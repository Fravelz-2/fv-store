import type { Metadata } from "next";

import { AccountOrdersPage } from "@/features/account/AccountOrdersPage";
import { getSessionUser } from "@/lib/firebase/server-auth";
import { listStoreOrdersByUid } from "@/lib/orders/repository";
import { toAccountOrders } from "@/types/account-order";

export const metadata: Metadata = {
  title: "Mis pedidos",
  description: "Consulta el estado de tus compras, envíos y devoluciones.",
  robots: { index: false, follow: false },
};

export default async function Page() {
  const user = await getSessionUser();
  const orders = user
    ? toAccountOrders(await listStoreOrdersByUid(user.uid))
    : [];

  return <AccountOrdersPage initialOrders={orders} />;
}
