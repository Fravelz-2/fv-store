import { cartLineKey } from "@/lib/cart/cart-line-key";
import type { CartItem } from "@/types/product";

export function mergeCartItems(
  localItems: CartItem[],
  remoteItems: CartItem[],
): CartItem[] {
  const quantities = new Map<string, CartItem>();

  for (const item of remoteItems) {
    quantities.set(cartLineKey(item), { ...item });
  }

  for (const item of localItems) {
    const key = cartLineKey(item);
    const existing = quantities.get(key);
    if (existing) {
      quantities.set(key, {
        ...existing,
        quantity: existing.quantity + item.quantity,
      });
      continue;
    }
    quantities.set(key, { ...item });
  }

  return Array.from(quantities.values());
}
