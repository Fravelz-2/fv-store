import { getProductGalleryAssets } from "@/lib/products/assets";
import type { Product } from "@/types/product";

export function attachLocalProductImages(products: Product[]): Product[] {
  return products.map((product) => {
    if (product.images && product.images.length > 0) {
      return product;
    }

    const gallery = getProductGalleryAssets(product.slug);
    if (gallery.length === 0) return product;

    return {
      ...product,
      images: gallery.map((asset) => asset.src),
      imageAlts: gallery.map((asset) => asset.alt),
    };
  });
}
