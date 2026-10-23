import type { Metadata } from "next";
import { Suspense } from "react";

import { AuthForm } from "@/features/account/components/AuthForm";

export const metadata: Metadata = {
  title: "Iniciar sesión",
  description: "Accede a tu cuenta para ver pedidos, envíos y devoluciones.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="text-fv-text text-3xl font-bold">Iniciar sesión</h1>
      <p className="text-fv-text-muted mt-2 text-sm">
        Entra para ver tus pedidos, el estado del envío y solicitar
        devoluciones.
      </p>
      <div className="mt-8">
        <Suspense
          fallback={
            <p className="text-fv-text-muted text-sm">Cargando formulario...</p>
          }
        >
          <AuthForm mode="login" />
        </Suspense>
      </div>
    </div>
  );
}
