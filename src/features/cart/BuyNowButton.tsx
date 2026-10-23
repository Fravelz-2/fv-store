"use client";

import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { PRIMARY_CATALOG_ID } from "@/data/products";
import { useCart } from "@/contexts/cart-context";

type BuyNowButtonProps = Omit<ComponentProps<typeof Button>, "onClick"> & {
  productId?: string;
  quantity?: number;
  productSize?: string;
};

function useBuyNow(
  productId = PRIMARY_CATALOG_ID,
  quantity = 1,
  productSize?: string,
) {
  const { addItem } = useCart();
  const router = useRouter();

  return () => {
    addItem(productId, quantity, productSize);
    router.push("/checkout");
  };
}

export function BuyNowButton({
  productId = PRIMARY_CATALOG_ID,
  quantity = 1,
  productSize,
  ...props
}: BuyNowButtonProps) {
  const buyNow = useBuyNow(productId, quantity, productSize);

  return <Button type="button" onClick={buyNow} {...props} />;
}
