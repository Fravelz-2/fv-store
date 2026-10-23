import type { CartItem } from "@/types/product";

export function parseCartItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];

  return raw.flatMap((entry) => {
    if (
      typeof entry !== "object" ||
      entry === null ||
      !("productId" in entry) ||
      !("quantity" in entry)
    ) {
      return [];
    }

    const productId = entry.productId;
    const quantity = entry.quantity;
    const size =
      "size" in entry && typeof entry.size === "string" && entry.size.trim()
        ? entry.size.trim()
        : undefined;

    if (typeof productId !== "string" || typeof quantity !== "number") {
      return [];
    }

    if (quantity <= 0) return [];

    return [{ productId, quantity, ...(size ? { size } : {}) }];
  });
}
