import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { ProductCard } from "@/features/catalog/ProductCard";
import { BuyNowButton } from "@/features/cart/BuyNowButton";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/categories";
import { cn } from "@/lib/cn";
import { focusRing } from "@/lib/focus-ring";
import { CHANNEL_STOREFRONTS } from "@/lib/nav";
import { getPrimaryProduct } from "@/lib/products/repository";
import {
  getProductPrimaryImage,
  resolveProductImageSrc,
} from "@/lib/products/resolve-image";
import { SITE_TAGLINE } from "@/lib/site";
import { productViewTransitionName } from "@/lib/view-transitions";

export async function HomePage() {
  const product = await getPrimaryProduct();
  const category = categories.find((c) => c.id === product.categoryId);
  const primaryImage = getProductPrimaryImage(product);
  const imageSrc = primaryImage
    ? resolveProductImageSrc(primaryImage)
    : undefined;

  return (
    <div>
      <section className="border-fv-border relative overflow-hidden border-b">
        <div
          className="fv-hero-gradient pointer-events-none absolute inset-0 opacity-60"
          aria-hidden
        />
        <div
          className="from-fv-bg/80 pointer-events-none absolute inset-0 bg-gradient-to-r to-transparent"
          aria-hidden
        />
        <div
          className={cn(
            "relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6",
            "lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24",
          )}
        >
          <div>
            <p className="text-fv-accent-text text-sm font-semibold tracking-wide uppercase">
              {SITE_TAGLINE}
            </p>
            <h1 className="text-fv-text mt-3 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {product.title}
            </h1>
            <p className="text-fv-text-muted mt-4 max-w-lg text-lg">
              {product.description} Pedidos por WhatsApp; envío a todo el país.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href={`/producto/${product.slug}`}>Ver camiseta</Link>
              </Button>
              <BuyNowButton
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
                productId={product.id}
                productSize={
                  product.sizes?.find((size) => size.inStock !== false)?.label
                }
              >
                Comprar ahora
              </BuyNowButton>
            </div>
          </div>

          {imageSrc ? (
            <Link
              href={`/producto/${product.slug}`}
              className="border-fv-border bg-fv-surface relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl border lg:mx-0 lg:max-w-none"
            >
              <Image
                src={imageSrc}
                alt={product.title}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
                style={{
                  viewTransitionName: productViewTransitionName(product.slug),
                }}
              />
            </Link>
          ) : null}
        </div>
      </section>

      <nav
        aria-labelledby="store-channels-title"
        className="page-container py-10 sm:py-12"
      >
        <h2
          id="store-channels-title"
          className="text-fv-text text-2xl font-bold tracking-tight"
        >
          Tiendas de los canales
        </h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {CHANNEL_STOREFRONTS.map(({ slug, name, description }) => (
            <li key={slug}>
              <Link
                href={`/${slug}`}
                className={cn(
                  "group border-fv-border bg-fv-bg-elevated hover:border-fv-text-muted hover:bg-fv-surface flex h-full items-center gap-3 rounded-xl border p-3 transition-colors sm:p-4",
                  focusRing,
                )}
              >
                <Image
                  src={`/colecciones/${slug}/logo.webp`}
                  alt=""
                  width={52}
                  height={52}
                  className="bg-fv-surface size-12 shrink-0 rounded-lg object-cover lg:size-13"
                  sizes="52px"
                />
                <span className="min-w-0 flex-1">
                  <span className="text-fv-text block font-semibold">
                    {name}
                  </span>
                  <span className="text-fv-text-muted mt-0.5 block text-sm leading-snug">
                    {description}
                  </span>
                </span>
                <ArrowRightIcon
                  aria-hidden="true"
                  className="text-fv-text-muted group-hover:text-fv-text size-4 shrink-0"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="border-fv-border bg-fv-bg-elevated border-t">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-fv-text text-2xl font-bold">La camiseta</h2>
          <p className="text-fv-text-muted mt-2 max-w-xl">
            Edición retro Colombia Italia 90 — tallas S a XL. Confirmamos pedido
            y seguimiento por WhatsApp.
          </p>
          <div className="mt-8 max-w-sm">
            <ProductCard product={product} category={category} />
          </div>
        </div>
      </section>
    </div>
  );
}
