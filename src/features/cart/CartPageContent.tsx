"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import {
  MinusIcon,
  PlusIcon,
  ShoppingCartIcon,
  Trash2Icon,
} from "lucide-react";

import { ProductMedia } from "@/components/product/ProductMedia";
import { Button } from "@/components/ui/button";
import { AccessiblePrice } from "@/components/ui/accessible-price";
import { useCart } from "@/contexts/cart-context";
import { cartLineKey } from "@/lib/cart/cart-line-key";
import { buildCartLines } from "@/lib/cart/build-lines";
import { matchesCartLine } from "@/lib/cart/cart-line-key";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";

export function AddToCartButton({
  productId,
  size,
  disabled,
  className,
}: {
  productId: string;
  size?: string;
  disabled?: boolean;
  className?: string;
}) {
  const { addItem, updateQuantity, items } = useCart();
  const quantity =
    items.find((item) => matchesCartLine(item, productId, size))?.quantity ?? 0;

  if (quantity === 0) {
    return (
      <Button
        className={cn("justify-center", className)}
        disabled={disabled}
        onClick={() => addItem(productId, 1, size)}
      >
        <ShoppingCartIcon className="size-4" />
        Añadir al carrito
      </Button>
    );
  }

  return (
    <div
      className={cn(
        "border-fv-border bg-fv-surface flex h-11 items-center gap-1 rounded-lg border px-1",
        className,
      )}
    >
      <Button
        variant="ghost"
        size="sm"
        className="size-9 shrink-0 p-0"
        aria-label="Reducir cantidad"
        disabled={disabled}
        onClick={() => updateQuantity(productId, quantity - 1, size)}
      >
        <MinusIcon className="size-4" />
      </Button>
      <span
        className="text-fv-text min-w-8 text-center text-sm font-semibold tabular-nums"
        aria-live="polite"
        aria-atomic="true"
      >
        {quantity}
      </span>
      <Button
        variant="ghost"
        size="sm"
        className="size-9 shrink-0 p-0"
        aria-label="Añadir otro"
        disabled={disabled}
        onClick={() => addItem(productId, 1, size)}
      >
        <PlusIcon className="size-4" />
      </Button>
    </div>
  );
}

type CartPageContentProps = {
  products: Product[];
};

export function CartPageContent({ products }: CartPageContentProps) {
  const { items, updateQuantity, removeItem, clearCart } = useCart();
  const productMap = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products],
  );
  const lines = useMemo(
    () => buildCartLines(items, productMap),
    [items, productMap],
  );

  // Drop orphaned localStorage lines whose product no longer exists.
  useEffect(() => {
    const knownIds = new Set(products.map((product) => product.id));
    const orphans = items.filter((item) => !knownIds.has(item.productId));
    for (const orphan of orphans) {
      removeItem(orphan.productId, orphan.size);
    }
  }, [items, products, removeItem]);

  const primarySlug = products[0]?.slug ?? "camiseta-colombia-italia-90-retro";
  const currency = lines[0]?.product.currency ?? "COP";
  const total = lines.reduce((sum, line) => sum + line.subtotal, 0);

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <ShoppingCartIcon className="text-fv-text-muted mx-auto size-12 opacity-50" />
        <h1 className="text-fv-text mt-4 text-2xl font-bold">Carrito vacío</h1>
        <p className="text-fv-text-muted mt-2">
          Añade camisetas desde el catálogo para continuar con tu pedido.
        </p>
        <Button asChild className="mt-6">
          <Link href={`/producto/${primarySlug}`}>Ver camiseta</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-fv-text text-3xl font-bold">Carrito</h1>
          <p className="text-fv-text-muted mt-1">
            {lines.length} producto{lines.length !== 1 ? "s" : ""} en el carrito
          </p>
        </div>
        <Button
          variant="ghost"
          onClick={clearCart}
          className="w-full sm:w-auto"
        >
          Vaciar carrito
        </Button>
      </div>

      <ul className="divide-fv-border border-fv-border bg-fv-surface mt-8 divide-y rounded-lg border">
        {lines.map(({ item, product, subtotal }) => (
          <li key={cartLineKey(item)} className="p-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-start">
              <div className="w-full shrink-0 md:w-28 lg:w-32">
                <ProductMedia
                  title={product.title}
                  alt={product.imageAlts?.[0]}
                  imageUrl={product.images?.[0]}
                  aspectClassName="aspect-square"
                  className="rounded-md"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-4">
                <div className="min-w-0">
                  <Link
                    href={`/producto/${product.slug}`}
                    className="text-fv-text hover:text-fv-accent-text font-semibold"
                  >
                    {product.title}
                  </Link>
                  <p className="text-fv-text-muted mt-1 text-sm">
                    <AccessiblePrice
                      amount={product.price}
                      currency={product.currency}
                    />{" "}
                    c/u
                    {item.size ? ` · Talla ${item.size}` : ""}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <fieldset className="m-0 flex items-center gap-2 border-0 p-0">
                    <legend className="sr-only">
                      {`Cantidad de ${product.title}`}
                    </legend>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label={`Reducir cantidad de ${product.title}`}
                      onClick={() =>
                        updateQuantity(product.id, item.quantity - 1, item.size)
                      }
                    >
                      <MinusIcon className="size-4" />
                    </Button>
                    <span
                      className="w-8 text-center font-medium"
                      aria-live="polite"
                      aria-atomic="true"
                    >
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label={`Aumentar cantidad de ${product.title}`}
                      onClick={() =>
                        updateQuantity(product.id, item.quantity + 1, item.size)
                      }
                    >
                      <PlusIcon className="size-4" />
                    </Button>
                  </fieldset>

                  <div className="flex items-center gap-3">
                    <AccessiblePrice
                      amount={subtotal}
                      currency={product.currency}
                      as="p"
                      className="text-fv-text shrink-0 font-semibold"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Eliminar ${product.title} del carrito`}
                      onClick={() => removeItem(product.id, item.size)}
                    >
                      <Trash2Icon className="size-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div
        className={cn(
          "border-fv-border bg-fv-surface mt-8 flex flex-col gap-4 rounded-lg border p-6",
          "md:flex-row md:items-center md:justify-between",
        )}
      >
        <div>
          <p className="text-fv-text-muted text-sm">Subtotal productos</p>
          <AccessiblePrice
            amount={total}
            currency={currency}
            as="p"
            className="text-fv-text text-2xl font-bold"
          />
          <p className="text-fv-text-muted mt-1 text-xs">
            El envío se estima en el checkout. Demo sin cobro.
          </p>
        </div>
        <Button asChild size="lg" className="w-full md:w-auto">
          <Link href="/checkout">Ir al checkout</Link>
        </Button>
      </div>
    </div>
  );
}
