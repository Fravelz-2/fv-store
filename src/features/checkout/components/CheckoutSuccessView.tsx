import Link from "next/link";

import { Button } from "@/components/ui/button";
import { DemoNoChargeBanner } from "@/features/checkout/components/DemoNoChargeBanner";

type CheckoutSuccessViewProps = {
  shopOrderId?: string;
  storeOrderId?: string;
  demo?: boolean;
};

export function CheckoutSuccessView({
  shopOrderId,
  storeOrderId,
  demo = true,
}: CheckoutSuccessViewProps) {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center sm:px-6">
      {demo && <DemoNoChargeBanner className="mb-8 text-left" />}
      <h1 className="text-fv-text text-2xl font-bold">
        {demo ? "Simulación completada" : "¡Pedido confirmado!"}
      </h1>
      <p className="text-fv-text-muted mt-4">
        {demo
          ? "Flujo de checkout terminado en modo vitrina. No se cobró nada, no se guardó dirección ni se creó un pedido real."
          : "Recibimos tu pedido. Te contactaremos por WhatsApp para coordinar la entrega."}
      </p>
      {shopOrderId && (
        <p className="text-fv-text mt-2 font-medium">
          Referencia {demo ? "demo" : ""}: {shopOrderId}
        </p>
      )}
      {storeOrderId && !demo && (
        <p className="text-fv-text-muted mt-1 text-sm">
          ID interno: {storeOrderId}
        </p>
      )}
      <Button className="mt-6" asChild>
        <Link href="/">Volver al inicio</Link>
      </Button>
    </div>
  );
}
