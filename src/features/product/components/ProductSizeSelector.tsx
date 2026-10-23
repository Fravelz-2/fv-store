"use client";

import { cn } from "@/lib/cn";
import type { ProductSize } from "@/types/product";

type ProductSizeSelectorProps = {
  sizes: ProductSize[];
  value: string;
  onChange: (size: string) => void;
  disabled?: boolean;
};

export function ProductSizeSelector({
  sizes,
  value,
  onChange,
  disabled,
}: ProductSizeSelectorProps) {
  if (sizes.length === 0) return null;

  return (
    <fieldset disabled={disabled}>
      <legend className="text-fv-text text-sm font-semibold">Talla</legend>
      <div
        className="mt-2 flex flex-wrap gap-2"
        role="radiogroup"
        aria-label="Seleccionar talla"
      >
        {sizes.map((size) => {
          const isSelected = value === size.label;
          const isUnavailable = disabled || size.inStock === false;

          return (
            <button
              key={size.label}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isUnavailable}
              onClick={() => onChange(size.label)}
              className={cn(
                "min-w-11 cursor-pointer rounded-lg border px-3 py-2 text-sm font-semibold transition-colors",
                isSelected
                  ? "border-fv-accent bg-fv-accent/15 text-fv-accent-text ring-fv-accent/40 ring-2"
                  : "border-fv-border text-fv-text hover:border-fv-accent/40",
                isUnavailable && "cursor-not-allowed opacity-50",
              )}
            >
              {size.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
