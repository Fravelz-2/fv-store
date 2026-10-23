import type { Metadata } from "next";

import { LegalPageLayout } from "@/app/(shop)/legal/_components/LegalPageLayout";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Devoluciones y cambios",
  description: `Política de devoluciones de ${SITE_NAME}.`,
};

const sections = [
  {
    title: "1. Derecho de retracto",
    paragraphs: [
      "De acuerdo con la Ley 1480 de 2011 (Estatuto del Consumidor), en compras a distancia tienes derecho a retractarte dentro de los 5 días hábiles siguientes a la entrega, siempre que el producto no haya sido usado y conserve empaque y etiquetas.",
    ],
  },
  {
    title: "2. Productos no elegibles",
    paragraphs: [
      "No aplican devoluciones por cambio de talla si el producto fue usado, o por productos personalizados. Artículos en oferta pueden tener condiciones específicas indicadas en la ficha.",
    ],
  },
  {
    title: "3. Proceso",
    paragraphs: [
      "Para iniciar una devolución o cambio, contáctanos con el número de pedido y fotos del producto. Evaluaremos el caso y coordinaremos la recogida según políticas del proveedor y transportadora.",
      "Los reembolsos se procesan una vez recibido y verificado el producto, por el mismo medio de pago utilizado en la compra.",
    ],
  },
  {
    title: "4. Productos defectuosos",
    paragraphs: [
      "Si recibes un producto defectuoso o diferente al pedido, notifícanos en las primeras 48 horas con evidencia fotográfica para gestionar cambio o reembolso sin costo adicional de envío cuando corresponda.",
    ],
  },
];

export default function DevolucionesPage() {
  return (
    <LegalPageLayout
      title="Devoluciones y cambios"
      description="Retracto, cambios y productos defectuosos."
      sections={sections}
    />
  );
}
