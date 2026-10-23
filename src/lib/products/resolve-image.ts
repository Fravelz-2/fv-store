import { getProductImageAssets } from "@/lib/products/assets";
import { getSiteUrl } from "@/lib/site";
import type { ProductImage } from "@/types/product";

export function getProductPrimaryImage(product: {
  slug: string;
  images?: ProductImage[];
}): ProductImage | undefined {
  return product.images?.[0] ?? getProductImageAssets(product.slug)[0];
}

export function resolveProductImageSrc(image: ProductImage): string {
  return typeof image === "string" ? image : image.src;
}

export function resolveProductImageUrl(image: ProductImage): string {
  const src = resolveProductImageSrc(image);
  if (src.startsWith("http")) return src;
  return `${getSiteUrl()}${src.startsWith("/") ? src : `/${src}`}`;
}
