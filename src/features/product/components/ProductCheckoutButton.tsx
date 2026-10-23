"use client";

import { useRouter } from "next/navigation";

import { useCart } from "@/contexts/cart-context";
import { cn } from "@/lib/cn";

type ProductCheckoutButtonProps = {
  productId: string;
  size?: string;
  disabled?: boolean;
  className?: string;
};

export function ProductCheckoutButton({
  productId,
  size,
  disabled,
  className,
}: ProductCheckoutButtonProps) {
  const { addItem, hasItem } = useCart();
  const router = useRouter();

  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        "border-fv-border text-fv-text hover:border-fv-accent/40 inline-flex h-11 cursor-pointer items-center justify-center rounded-lg border px-6 text-sm font-semibold transition-colors",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      onClick={() => {
        if (!hasItem(productId, size)) addItem(productId, 1, size);
        router.push("/checkout");
      }}
    >
      Ir al checkout
    </button>
  );
}
