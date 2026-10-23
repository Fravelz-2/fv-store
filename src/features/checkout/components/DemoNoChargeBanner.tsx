import { AlertTriangleIcon } from "lucide-react";

import { cn } from "@/lib/cn";

type DemoNoChargeBannerProps = {
  className?: string;
};

/**
 * Camino A — banner inevitable: el visitante debe entender “no cobro” en segundos.
 * Texto explícito + `<output>` (status nativo; no solo color de aviso).
 */
export function DemoNoChargeBanner({ className }: DemoNoChargeBannerProps) {
  return (
    <output
      aria-live="polite"
      className={cn(
        "border-fv-demo-border bg-fv-demo-bg text-fv-demo-text flex gap-3 rounded-lg border px-4 py-3",
        className,
      )}
    >
      <AlertTriangleIcon
        className="mt-0.5 size-5 shrink-0"
        aria-hidden="true"
      />
      <div className="min-w-0 text-sm leading-relaxed">
        <p className="font-semibold">Checkout demo — sin cobro</p>
        <p className="mt-1">
          Esta es una vitrina UI.{" "}
          <strong className="font-semibold">No se procesa ningún pago</strong>,
          no se cobra con Mercado Pago ni con tarjeta, y no se crea un pedido
          real. Al confirmar solo verás una simulación local.
        </p>
      </div>
    </output>
  );
}
