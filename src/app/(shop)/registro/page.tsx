import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthForm } from "@/features/account/components/AuthForm";

export const metadata: Metadata = {
  title: "Crear cuenta",
  description: "Regístrate para guardar tu historial de compras en Store FV.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="text-fv-text text-3xl font-bold">Crear cuenta</h1>
      <p className="text-fv-text-muted mt-2 text-sm">
        Regístrate para llevar el seguimiento de tus pedidos y devoluciones.
      </p>
      <div className="mt-8">
        <Suspense
          fallback={
            <p className="text-fv-text-muted text-sm">Cargando formulario...</p>
          }
        >
          <AuthForm mode="register" />
        </Suspense>
      </div>
    </div>
  );
}
