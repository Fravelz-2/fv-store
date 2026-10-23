import {
  FieldValue,
  Timestamp,
  type DocumentData,
  type QueryDocumentSnapshot,
} from "firebase-admin/firestore";

import { getAdminFirestore } from "@/lib/firebase/admin";
import type {
  CreateStoreOrderInput,
  PaymentMethod,
  PaymentStatus,
  StoreOrder,
  StoreOrderStatus,
} from "@/types/order";

const ORDERS_COLLECTION = "orders";

function timestampToIso(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === "string") {
    return value;
  }
  return new Date().toISOString();
}

function mapOrderDoc(doc: QueryDocumentSnapshot<DocumentData>): StoreOrder {
  const data = doc.data();

  return {
    id: doc.id,
    uid: String(data.uid),
    shopOrderId: String(data.shopOrderId),
    status: data.status as StoreOrderStatus,
    paymentMethod:
      (data.paymentMethod as PaymentMethod | undefined) ?? "mercadopago",
    paymentStatus:
      (data.paymentStatus as PaymentStatus | undefined) ?? "pending",
    lines: data.lines ?? [],
    shipping: data.shipping,
    subtotal: Number(data.subtotal ?? 0),
    shippingAmount:
      typeof data.shippingAmount === "number" ? data.shippingAmount : undefined,
    total: Number(data.total ?? 0),
    currency: String(data.currency ?? "COP"),
    notes: typeof data.notes === "string" ? data.notes : undefined,
    returnReason:
      typeof data.returnReason === "string" ? data.returnReason : undefined,
    createdAt: timestampToIso(data.createdAt),
    updatedAt: timestampToIso(data.updatedAt),
  };
}

export async function createStoreOrder(
  input: CreateStoreOrderInput,
): Promise<string> {
  const db = getAdminFirestore();
  const ref = db.collection(ORDERS_COLLECTION).doc();
  await ref.set({
    ...input,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
  return ref.id;
}

export async function listStoreOrdersByUid(uid: string): Promise<StoreOrder[]> {
  const db = getAdminFirestore();

  try {
    const snapshot = await db
      .collection(ORDERS_COLLECTION)
      .where("uid", "==", uid)
      .orderBy("createdAt", "desc")
      .get();

    return collectOrdersForUser(snapshot.docs, uid);
  } catch (error) {
    const code =
      error && typeof error === "object" && "code" in error
        ? Number(error.code)
        : undefined;

    if (code !== 9) throw error;

    const snapshot = await db
      .collection(ORDERS_COLLECTION)
      .where("uid", "==", uid)
      .get();

    return collectOrdersForUser(snapshot.docs, uid).sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }
}

function collectOrdersForUser(
  docs: QueryDocumentSnapshot<DocumentData>[],
  uid: string,
): StoreOrder[] {
  const orders: StoreOrder[] = [];

  for (const doc of docs) {
    const order = mapOrderDoc(doc);
    if (order.uid === uid) orders.push(order);
  }

  return orders;
}

export async function listAllStoreOrders(): Promise<StoreOrder[]> {
  const db = getAdminFirestore();

  try {
    const snapshot = await db
      .collection(ORDERS_COLLECTION)
      .orderBy("createdAt", "desc")
      .get();

    return snapshot.docs.map((doc) =>
      mapOrderDoc(doc as QueryDocumentSnapshot<DocumentData>),
    );
  } catch {
    const snapshot = await db.collection(ORDERS_COLLECTION).get();
    return snapshot.docs
      .map((doc) => mapOrderDoc(doc as QueryDocumentSnapshot<DocumentData>))
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }
}

async function getStoreOrderById(orderId: string): Promise<StoreOrder | null> {
  const db = getAdminFirestore();
  const doc = await db.collection(ORDERS_COLLECTION).doc(orderId).get();
  if (!doc.exists) return null;
  return mapOrderDoc(doc as QueryDocumentSnapshot<DocumentData>);
}

export async function getStoreOrderForUser(
  orderId: string,
  uid: string,
): Promise<StoreOrder | null> {
  const order = await getStoreOrderById(orderId);
  if (!order || order.uid !== uid) return null;
  return order;
}

export async function updateStoreOrderStatus(
  orderId: string,
  status: StoreOrderStatus,
): Promise<StoreOrder | null> {
  const order = await getStoreOrderById(orderId);
  if (!order) return null;

  const db = getAdminFirestore();
  await db.collection(ORDERS_COLLECTION).doc(orderId).update({
    status,
    updatedAt: FieldValue.serverTimestamp(),
  });

  return {
    ...order,
    status,
    updatedAt: new Date().toISOString(),
  };
}

export type OrderStats = {
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  currency: string;
};

export async function getOrderStats(): Promise<OrderStats> {
  const orders = await listAllStoreOrders();
  const completedStatuses: StoreOrderStatus[] = [
    "processing",
    "shipped",
    "delivered",
  ];

  const revenueOrders = orders.filter((order) =>
    completedStatuses.includes(order.status),
  );

  return {
    totalOrders: orders.length,
    pendingOrders: orders.filter(
      (order) => order.status === "pending_confirmation",
    ).length,
    totalRevenue: revenueOrders.reduce((sum, order) => sum + order.total, 0),
    currency: orders[0]?.currency ?? "COP",
  };
}

export async function requestOrderReturn(
  orderId: string,
  uid: string,
  reason: string,
): Promise<StoreOrder | null> {
  const order = await getStoreOrderForUser(orderId, uid);
  if (!order) return null;

  const db = getAdminFirestore();
  await db.collection(ORDERS_COLLECTION).doc(orderId).update({
    status: "return_requested",
    returnReason: reason.trim(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  return {
    ...order,
    status: "return_requested",
    returnReason: reason.trim(),
    updatedAt: new Date().toISOString(),
  };
}
