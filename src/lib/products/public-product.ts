import type { Product } from "@/types/product";

export type PublicProduct = Product;

export function toPublicProducts(products: Product[]): PublicProduct[] {
  return products;
}
