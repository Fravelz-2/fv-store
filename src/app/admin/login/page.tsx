import { redirect } from "next/navigation";

import { AdminLoginForm } from "@/features/admin/AdminLoginForm";
import { isAdminConfigured } from "@/lib/admin/config";
import { isAdminSession } from "@/lib/admin/session";

export default async function AdminLoginPage() {
  if (!isAdminConfigured()) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="text-fv-text text-2xl font-bold">
          Admin no configurado
        </h1>
        <p className="text-fv-text-muted mt-3 text-sm">
          Define <code className="text-fv-text">ADMIN_SECRET</code> en tu
          archivo de entorno para habilitar el panel.
        </p>
      </div>
    );
  }

  if (await isAdminSession()) {
    redirect("/admin");
  }

  return (
    <div className="px-4 pb-16">
      <AdminLoginForm />
    </div>
  );
}
