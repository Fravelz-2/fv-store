import type { CartItem } from "@/types/product";

export function cartLineKey(
  item: Pick<CartItem, "productId" | "size">,
): string {
  return `${item.productId}::${item.size ?? ""}`;
}

export function matchesCartLine(
  item: CartItem,
  productId: string,
  size?: string,
): boolean {
  return item.productId === productId && (item.size ?? undefined) === size;
}
