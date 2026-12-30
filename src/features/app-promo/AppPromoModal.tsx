"use client";

import { Download, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import {
  APP_APK_URL,
  APP_PROMO_STORAGE_KEY,
  shouldShowAppPromo,
} from "@/features/app-promo/app-promo";
import { StoreLogoMark } from "@/lib/brand/store-logo-mark";

const OPEN_DELAY_MS = 1500;

function readClosedAt(): string | null {
  try {
    return localStorage.getItem(APP_PROMO_STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveClosedAt() {
  try {
    localStorage.setItem(APP_PROMO_STORAGE_KEY, String(Date.now()));
  } catch {
    // Sin almacenamiento, el modal vuelve a salir en la próxima visita.
  }
}

export function AppPromoModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!shouldShowAppPromo(pathname, readClosedAt(), Date.now())) return;

    const timer = window.setTimeout(() => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
    }, OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="app-promo-title"
      aria-describedby="app-promo-description"
      onClose={saveClosedAt}
      className="border-fv-border bg-fv-bg-elevated text-fv-text m-auto w-[calc(100%-2rem)] max-w-sm overflow-hidden rounded-xl border p-0 shadow-xl backdrop:bg-black/60"
    >
      <div className="fv-tricolor-stripe h-1" aria-hidden />
      <div className="relative flex flex-col items-center gap-4 px-6 pt-10 pb-6 text-center">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Cerrar"
          onClick={close}
          className="absolute top-2 right-2"
        >
          <X className="size-5" aria-hidden />
        </Button>
        <StoreLogoMark size={72} decorative />
        <div className="flex flex-col gap-2">
          <h2 id="app-promo-title" className="text-xl font-bold">
            Lleva Store FV en tu celular
          </h2>
          <p
            id="app-promo-description"
            className="text-fv-text-muted text-sm text-pretty"
          >
            Mira la camiseta Colombia Italia 90 y las colecciones desde la app
            para Android.
          </p>
        </div>
        <Button asChild size="block">
          <a href={APP_APK_URL} download onClick={close}>
            <Download className="size-5" aria-hidden />
            Descargar APK
          </a>
        </Button>
        <p className="text-fv-text-muted text-xs text-pretty">
          Pesa unos 54 MB. Al abrir el archivo, Android puede pedirte permiso
          para instalar apps de esta fuente.
        </p>
        <Button type="button" variant="ghost" size="sm" onClick={close}>
          Ahora no
        </Button>
      </div>
    </dialog>
  );
}
