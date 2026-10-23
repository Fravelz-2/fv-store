import type { Metadata } from "next";

import { ProductDetailPage } from "@/features/product/ProductDetailPage";
import { getProductBySlug } from "@/lib/products/repository";
import { resolveProductImageUrl } from "@/lib/products/resolve-image";
import type { ProductImage } from "@/types/product";

export const revalidate = 3600;

type PageProps = {
  params: Promise<{ slug: string }>;
};

function productImageUrl(image: ProductImage): string {
  return resolveProductImageUrl(image);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Producto no encontrado" };
  }

  const image = product.images?.[0];
  const ogImage = image ? productImageUrl(image) : undefined;

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      url: `/producto/${slug}`,
      type: "website",
      ...(ogImage ? { images: [{ url: ogImage, alt: product.title }] } : {}),
    },
    twitter: {
      title: product.title,
      description: product.description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default function Page({ params }: PageProps) {
  return <ProductDetailPage params={params} />;
}
