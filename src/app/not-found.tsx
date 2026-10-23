import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-fv-accent-text text-6xl font-bold">404</p>
      <h1 className="text-fv-text mt-4 text-2xl font-bold">
        Página no encontrada
      </h1>
      <p className="text-fv-text-muted mt-2">
        La página que buscas no existe o fue movida.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Volver al inicio</Link>
      </Button>
    </div>
  );
}
