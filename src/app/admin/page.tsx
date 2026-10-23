import { redirect } from "next/navigation";
import type { Metadata } from "next";

import { AdminDashboard } from "@/features/admin/AdminDashboard";
import { isAdminConfigured } from "@/lib/admin/config";
import { isAdminSession } from "@/lib/admin/session";

export const metadata: Metadata = {
  title: "Ventas",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!isAdminConfigured()) {
    redirect("/admin/login");
  }

  if (!(await isAdminSession())) {
    redirect("/admin/login");
  }

  return <AdminDashboard />;
}
