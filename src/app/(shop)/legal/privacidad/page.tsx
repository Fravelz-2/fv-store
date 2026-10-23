import type { Metadata } from "next";

import { LegalPageLayout } from "@/app/(shop)/legal/_components/LegalPageLayout";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Cómo ${SITE_NAME} trata tus datos personales.`,
};

const sections = [
  {
    title: "1. Responsable",
    paragraphs: [
      `${SITE_NAME} es responsable del tratamiento de los datos que nos proporcionas al comprar o contactarnos.`,
    ],
  },
  {
    title: "2. Datos que recopilamos",
    paragraphs: [
      "En el checkout recopilamos: nombre, apellidos, teléfono o WhatsApp, correo electrónico (si lo indicas), departamento, ciudad, dirección y barrio.",
      "También registramos datos técnicos básicos de navegación (cookies de sesión, analítica agregada) para mejorar el sitio.",
    ],
  },
  {
    title: "3. Finalidad",
    paragraphs: [
      "Usamos tus datos para procesar y entregar pedidos, comunicarnos sobre el estado del envío, cumplir obligaciones legales y mejorar nuestros servicios.",
      "Compartimos datos de envío con proveedores logísticos y Dropi únicamente para cumplir el pedido.",
    ],
  },
  {
    title: "4. Conservación y derechos",
    paragraphs: [
      "Conservamos los datos el tiempo necesario para la relación comercial y obligaciones legales.",
      "Puedes solicitar acceso, corrección o eliminación de tus datos escribiendo al contacto indicado en el sitio, conforme a la Ley 1581 de 2012 (Habeas Data en Colombia).",
    ],
  },
];

export default function PrivacidadPage() {
  return (
    <LegalPageLayout
      title="Política de privacidad"
      description="Información sobre el tratamiento de datos personales."
      sections={sections}
    />
  );
}
