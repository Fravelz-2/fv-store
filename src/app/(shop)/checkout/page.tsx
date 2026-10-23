import type { Metadata } from "next";

import { CheckoutPageContent } from "@/features/checkout/CheckoutPageContent";
import { listColombiaDepartments } from "@/lib/shipping/colombia";
import { getProducts } from "@/lib/products/repository";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Checkout",
  description: "Finaliza tu pedido y confirma el envío.",
  robots: { index: false, follow: false },
};

export default async function Page() {
  const products = await getProducts();

  return (
    <CheckoutPageContent
      products={products}
      departments={listColombiaDepartments()}
    />
  );
}
