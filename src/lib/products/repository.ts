import { unstable_cache } from "next/cache";

import { PRIMARY_PRODUCT, products as catalogProducts } from "@/data/products";
import { attachLocalProductImages } from "@/lib/products/attach-local-images";
import { CATALOG_TAG } from "@/lib/products/catalog-tag";
import type { Product } from "@/types/product";

const getCachedProducts = unstable_cache(
  async () => attachLocalProductImages(catalogProducts),
  ["catalog-products"],
  { tags: [CATALOG_TAG], revalidate: 3600 },
);

export async function getProducts(): Promise<Product[]> {
  return getCachedProducts();
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((product) => product.slug === slug);
}

export async function getPrimaryProduct(): Promise<Product> {
  const products = await getProducts();
  return products.find((product) => product.featured) ?? PRIMARY_PRODUCT;
}

export async function searchProducts(query: string): Promise<Product[]> {
  const products = await getProducts();
  const q = query.trim().toLowerCase();
  if (!q) return products;
  return products.filter(
    (product) =>
      product.title.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q) ||
      product.tags.some((tag) => tag.toLowerCase().includes(q)),
  );
}
