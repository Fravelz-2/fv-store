import { redirect } from "next/navigation";

import { AccountShell } from "@/features/account/components/AccountShell";
import { isFirebaseConfigured } from "@/lib/firebase/config";
import { getSessionUser } from "@/lib/firebase/server-auth";

export default async function AccountLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (!isFirebaseConfigured()) {
    redirect("/iniciar-sesion");
  }

  const user = await getSessionUser();
  if (!user) {
    redirect("/iniciar-sesion?next=/cuenta/pedidos");
  }

  return <AccountShell email={user.email}>{children}</AccountShell>;
}
