import type { Product } from "@/types/product";

type CartLineItem = {
  productId: string;
  quantity: number;
  size?: string;
};

export type CartLine = {
  item: CartLineItem;
  product: Product;
  subtotal: number;
};

export function buildCartLines(
  items: CartLineItem[],
  productMap: Map<string, Product>,
): CartLine[] {
  return items.flatMap((item) => {
    const product = productMap.get(item.productId);
    if (!product) return [];
    return [
      {
        item,
        product,
        subtotal: product.price * item.quantity,
      },
    ];
  });
}
