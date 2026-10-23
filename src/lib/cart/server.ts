import { FieldValue } from "firebase-admin/firestore";

import { parseCartItems } from "@/lib/cart/parse-items";
import { getAdminFirestore } from "@/lib/firebase/admin";
import type { CartItem } from "@/types/product";

const CARTS_COLLECTION = "carts";

export async function fetchServerCart(uid: string): Promise<CartItem[]> {
  const snapshot = await getAdminFirestore()
    .collection(CARTS_COLLECTION)
    .doc(uid)
    .get();

  if (!snapshot.exists) return [];
  return parseCartItems(snapshot.data()?.items);
}

export async function saveServerCart(
  uid: string,
  items: CartItem[],
): Promise<void> {
  await getAdminFirestore().collection(CARTS_COLLECTION).doc(uid).set(
    {
      items,
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true },
  );
}
