import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";

import { Badge } from "@/components/ui/badge";
import { ProductPurchaseControls } from "@/features/product/components/ProductPurchaseControls";
import { ProductGallery } from "@/features/product/components/ProductGallery";
import { ProductJsonLd } from "@/features/product/components/ProductJsonLd";
import { categories } from "@/data/categories";
import { getProductGalleryAssets } from "@/lib/products/assets";
import { getProductBySlug } from "@/lib/products/repository";
import {
  NAV_BACK,
  NAV_FORWARD,
  productViewTransitionName,
} from "@/lib/view-transitions";

type ProductDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function ProductDetailPage({ params }: ProductDetailProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = categories.find((c) => c.id === product.categoryId);
  const gallery = getProductGalleryAssets(product.slug);
  const images =
    product.images && product.images.length > 0
      ? product.images
      : gallery.map((asset) => asset.src);
  const imageAlts =
    product.imageAlts && product.imageAlts.length > 0
      ? product.imageAlts
      : gallery.map((asset) => asset.alt);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ProductJsonLd product={product} />
      <nav className="text-fv-text-muted mb-6 flex min-w-0 items-center text-sm">
        <Link
          href="/"
          className="hover:text-fv-text shrink-0"
          transitionTypes={[NAV_BACK]}
        >
          Inicio
        </Link>
        <span className="mx-2 shrink-0">/</span>
        <span className="text-fv-text truncate">{product.title}</span>
      </nav>

      <ViewTransition
        enter={{
          [NAV_BACK]: "nav-back",
          [NAV_FORWARD]: "nav-forward",
          default: "none",
        }}
        exit={{
          [NAV_BACK]: "nav-back",
          [NAV_FORWARD]: "nav-forward",
          default: "none",
        }}
        default="none"
      >
        <div className="grid gap-10 lg:grid-cols-2">
          <ProductGallery
            title={product.title}
            slug={product.slug}
            images={images}
            imageAlts={imageAlts}
            aspectClassName="aspect-[4/5]"
            className="border-fv-border rounded-lg border"
            priority
            transitionName={productViewTransitionName(product.slug)}
          />

          <div>
            {category && (
              <p className="text-fv-text-muted text-sm">{category.name}</p>
            )}
            <h1 className="text-fv-text mt-2 text-2xl font-bold sm:text-3xl lg:text-4xl">
              {product.title}
            </h1>
            <p className="text-fv-text-muted mt-4">{product.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="mt-8">
              <ProductPurchaseControls
                productId={product.id}
                price={product.price}
                compareAtPrice={product.compareAtPrice}
                currency={product.currency}
                sizes={product.sizes}
                disabled={!product.inStock}
                inStock={product.inStock}
                featured={product.featured}
              />
            </div>

            <div className="border-fv-border bg-fv-surface mt-10 rounded-lg border p-6">
              <h2 className="text-fv-text text-lg font-semibold">
                Descripción
              </h2>
              <p className="text-fv-text-muted mt-3 leading-relaxed">
                {product.longDescription}
              </p>
            </div>
          </div>
        </div>
      </ViewTransition>
    </div>
  );
}
