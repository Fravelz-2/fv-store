"use client";

import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { AccessiblePrice } from "@/components/ui/accessible-price";
import { AddToCartButton } from "@/features/cart/CartPageContent";
import { ProductCheckoutButton } from "@/features/product/components/ProductCheckoutButton";
import { ProductSizeSelector } from "@/features/product/components/ProductSizeSelector";
import { useCart } from "@/contexts/cart-context";
import { matchesCartLine } from "@/lib/cart/cart-line-key";
import { getDiscountPercent, getLineSavings } from "@/lib/products/pricing";
import type { ProductSize } from "@/types/product";

const EMPTY_SIZES: ProductSize[] = [];

type ProductPurchaseControlsProps = {
  productId: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  sizes?: ProductSize[];
  disabled?: boolean;
  inStock?: boolean;
  featured?: boolean;
};

export function ProductPurchaseControls({
  productId,
  price,
  compareAtPrice,
  currency,
  sizes = EMPTY_SIZES,
  disabled,
  inStock = true,
  featured,
}: ProductPurchaseControlsProps) {
  const { items } = useCart();
  const availableSizes = useMemo(
    () => sizes.filter((size) => size.inStock !== false),
    [sizes],
  );
  const [selectedSize, setSelectedSize] = useState(
    () => availableSizes[0]?.label ?? "",
  );

  const requiresSize = availableSizes.length > 0;
  const purchaseDisabled = disabled || (requiresSize && !selectedSize);
  const selectedSizeValue = selectedSize || undefined;

  const quantity =
    items.find((item) => matchesCartLine(item, productId, selectedSizeValue))
      ?.quantity ?? 0;

  const discountPercent = getDiscountPercent(price, compareAtPrice);
  const lineTotal = price * quantity;
  const compareAtLineTotal = compareAtPrice ? compareAtPrice * quantity : 0;
  const savings = getLineSavings(price, compareAtPrice, quantity);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          {compareAtPrice && compareAtPrice > price && (
            <AccessiblePrice
              amount={compareAtPrice}
              currency={currency}
              as="p"
              className="text-fv-text-muted text-xl line-through"
            />
          )}
          <AccessiblePrice
            amount={price}
            currency={currency}
            as="p"
            className="text-fv-text text-3xl font-bold"
          />
          {discountPercent != null && (
            <Badge variant="success">−{discountPercent}%</Badge>
          )}
        </div>
        {inStock ? (
          <Badge variant="success">Disponible</Badge>
        ) : (
          <Badge variant="warning">Agotado</Badge>
        )}
        {featured && <Badge variant="default">Destacado</Badge>}
      </div>

      {quantity > 0 && (
        <div className="border-fv-border bg-fv-surface rounded-lg border px-4 py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-fv-text-muted text-sm">
              Total ({quantity} {quantity === 1 ? "unidad" : "unidades"})
            </p>
            <AccessiblePrice
              amount={lineTotal}
              currency={currency}
              as="p"
              className="text-fv-text text-2xl font-bold tabular-nums"
            />
          </div>
          {savings > 0 && (
            <p className="text-fv-positive mt-1 text-sm">
              Ahorras <AccessiblePrice amount={savings} currency={currency} />
              {compareAtLineTotal > lineTotal && (
                <span className="text-fv-text-muted">
                  {" "}
                  · Antes{" "}
                  <AccessiblePrice
                    amount={compareAtLineTotal}
                    currency={currency}
                  />
                </span>
              )}
            </p>
          )}
        </div>
      )}

      {requiresSize ? (
        <ProductSizeSelector
          sizes={sizes}
          value={selectedSize}
          onChange={setSelectedSize}
          disabled={disabled}
        />
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <AddToCartButton
          productId={productId}
          size={selectedSizeValue}
          disabled={purchaseDisabled}
          className="w-full sm:w-auto"
        />
        <ProductCheckoutButton
          productId={productId}
          size={selectedSizeValue}
          disabled={purchaseDisabled}
          className="w-full sm:w-auto"
        />
      </div>
    </div>
  );
}
