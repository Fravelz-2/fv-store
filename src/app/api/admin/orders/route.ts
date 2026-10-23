import { NextResponse } from "next/server";
import { z } from "zod";

import { isAdminSession } from "@/lib/admin/session";
import {
  getOrderStats,
  listAllStoreOrders,
  updateStoreOrderStatus,
} from "@/lib/orders/repository";
import { toAccountOrders } from "@/types/account-order";
import type { StoreOrderStatus } from "@/types/order";

export async function GET() {
  if (!(await isAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [orders, stats] = await Promise.all([
    listAllStoreOrders(),
    getOrderStats(),
  ]);

  return NextResponse.json({
    orders: toAccountOrders(orders),
    stats,
  });
}

const patchSchema = z.object({
  orderId: z.string().min(1),
  status: z.enum([
    "pending_confirmation",
    "processing",
    "shipped",
    "delivered",
    "return_requested",
    "returned",
    "cancelled",
  ]),
});

export async function PATCH(request: Request) {
  if (!(await isAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const order = await updateStoreOrderStatus(
    parsed.data.orderId,
    parsed.data.status as StoreOrderStatus,
  );

  if (!order) {
    return NextResponse.json(
      { error: "Pedido no encontrado" },
      { status: 404 },
    );
  }

  return NextResponse.json({ ok: true, order });
}
