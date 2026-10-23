import type { Metadata } from "next";

import { CartPageContent } from "@/features/cart/CartPageContent";
import { getProducts } from "@/lib/products/repository";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Carrito",
  description: "Revisa los productos en tu carrito.",
  robots: { index: false, follow: false },
};

export default async function Page() {
  const products = await getProducts();
  return <CartPageContent products={products} />;
}
