import type { Metadata } from "next";

import { LegalPageLayout } from "@/app/(shop)/legal/_components/LegalPageLayout";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: `Condiciones de uso de ${SITE_NAME}.`,
};

const sections = [
  {
    title: "1. Aceptación",
    paragraphs: [
      `Al usar ${SITE_NAME} y realizar un pedido, aceptas estos términos. Si no estás de acuerdo, no utilices el sitio.`,
    ],
  },
  {
    title: "2. Naturaleza del servicio",
    paragraphs: [
      `${SITE_NAME} opera como tienda en línea de artículos deportivos y fan. Los productos se gestionan mediante un modelo de dropshipping: nosotros intermediamos la venta y la logística se coordina con proveedores y la plataforma Dropi en Colombia.`,
      "Los precios se muestran en pesos colombianos (COP). La disponibilidad puede variar según el inventario del proveedor.",
    ],
  },
  {
    title: "3. Pedidos y precios",
    paragraphs: [
      "Un pedido queda sujeto a confirmación de stock y datos de envío correctos. Nos reservamos el derecho de cancelar pedidos por errores de precio, fraude o indisponibilidad del producto.",
      "El precio final puede incluir costos de envío según la ciudad de destino, informados antes de confirmar la compra cuando aplique.",
    ],
  },
  {
    title: "4. Limitación de responsabilidad",
    paragraphs: [
      "Hacemos esfuerzos razonables por mostrar información precisa de productos. No somos el fabricante; reclamaciones por defectos de fábrica se gestionarán según la política de devoluciones y la normativa aplicable.",
    ],
  },
  {
    title: "5. Modificaciones",
    paragraphs: [
      "Podemos actualizar estos términos. La versión vigente estará publicada en esta página.",
    ],
  },
];

export default function TerminosPage() {
  return (
    <LegalPageLayout
      title="Términos y condiciones"
      description="Condiciones de uso de la tienda y del proceso de compra."
      sections={sections}
    />
  );
}
