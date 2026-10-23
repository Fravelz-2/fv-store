import type { Metadata } from "next";

import { LegalPageLayout } from "@/app/(shop)/legal/_components/LegalPageLayout";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de envíos",
  description: `Información de envíos y entregas de ${SITE_NAME}.`,
};

const sections = [
  {
    title: "1. Cobertura",
    paragraphs: [
      "Realizamos envíos a ciudades y municipios de Colombia cubiertos por nuestras transportadoras aliadas a través de Dropi (Coordinadora, Servientrega, Envia y otras según disponibilidad).",
    ],
  },
  {
    title: "2. Tiempos de entrega",
    paragraphs: [
      "El tiempo estimado de entrega es de 24 a 72 horas hábiles desde la confirmación del pedido, según la ciudad de destino y la transportadora asignada.",
      "Los plazos son orientativos y pueden variar por festividades, clima, direcciones de difícil acceso o fuerza mayor.",
    ],
  },
  {
    title: "3. Costos de envío",
    paragraphs: [
      "El costo del flete se calcula según el destino y se muestra en el checkout antes de confirmar el pedido, cuando la cotización esté disponible.",
      "En zonas no cubiertas te contactaremos para ofrecer alternativas o reembolso del valor del producto.",
    ],
  },
  {
    title: "4. Seguimiento",
    paragraphs: [
      "Recibirás información de seguimiento por WhatsApp o correo cuando la transportadora genere la guía.",
    ],
  },
];

export default function EnviosPage() {
  return (
    <LegalPageLayout
      title="Política de envíos"
      description="Cobertura, plazos y costos de entrega en Colombia."
      sections={sections}
    />
  );
}
