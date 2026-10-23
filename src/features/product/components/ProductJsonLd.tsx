import { resolveProductImageUrl } from "@/lib/products/resolve-image";
import { serializeJsonLd } from "@/lib/seo/json-ld";
import { getSiteUrl } from "@/lib/site";
import type { Product } from "@/types/product";

type ProductJsonLdProps = {
  product: Product;
};

export function ProductJsonLd({ product }: ProductJsonLdProps) {
  const images = (product.images ?? []).map(resolveProductImageUrl);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    ...(images.length > 0 ? { image: images } : {}),
    offers: {
      "@type": "Offer",
      url: `${getSiteUrl()}/producto/${product.slug}`,
      price: product.price,
      priceCurrency: product.currency,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
    />
  );
}
