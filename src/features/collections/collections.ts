import type { Metadata } from "next";
import {
  CodeXmlIcon,
  CoffeeIcon,
  Gamepad2Icon,
  LaptopIcon,
  NotebookPenIcon,
  ShirtIcon,
  TerminalIcon,
  type LucideIcon,
} from "lucide-react";

import { CHANNEL_STOREFRONTS } from "@/lib/nav";
import { SITE_NAME } from "@/lib/site";

export type CollectionSlug = (typeof CHANNEL_STOREFRONTS)[number]["slug"];

type CollectionContent = {
  theme: "games" | "tech" | "ideas";
  headline: string;
  description: string;
  merchAlt: string;
  banner: { width: number; height: number; alt: string };
  internationalShippingPlanned?: boolean;
  items: {
    title: string;
    description: string;
    icon: LucideIcon;
  }[];
};

const collectionContent: Record<CollectionSlug, CollectionContent> = {
  "fravelz-games": {
    theme: "games",
    headline: "Juega fuera de la pantalla.",
    description:
      "Camisetas y hoodies con el personaje y la identidad de Fravelz Games.",
    merchAlt: "Camiseta negra y sudadera azul con motivos pixelados en cian",
    banner: {
      width: 1740,
      height: 339,
      alt: "Fravelz Games y su emblema pixelado sobre un fondo azul",
    },
    internationalShippingPlanned: true,
    items: [
      {
        title: "Camisetas",
        description:
          "Diseños con el personaje del canal y el emblema de Fravelz Games.",
        icon: ShirtIcon,
      },
      {
        title: "Hoodies",
        description:
          "Sudaderas con capucha que llevan el personaje y la marca del canal.",
        icon: Gamepad2Icon,
      },
    ],
  },
  fravelz: {
    theme: "tech",
    headline: "Vístete en modo terminal.",
    description:
      "Ropa con chistes de programación, guiños a Linux y frases que parecen escritas en la terminal.",
    merchAlt: "Camiseta de grafito con un símbolo de terminal y sudadera negra",
    banner: {
      width: 1560,
      height: 529,
      alt: "Personaje de Fravelz con iluminación azul",
    },
    items: [
      {
        title: "Programación",
        description:
          "Prendas con humor de código, errores y commits de última hora.",
        icon: CodeXmlIcon,
      },
      {
        title: "Linux",
        description:
          "Ropa con guiños a las distros y a quienes las hacen suyas.",
        icon: LaptopIcon,
      },
      {
        title: "Terminal",
        description: "Diseños de consola con comandos, prompts y cursores.",
        icon: TerminalIcon,
      },
    ],
  },
  "mejores-ideas": {
    theme: "ideas",
    headline: "Ideas que te acompañan.",
    description:
      "Frases de Mejores Ideas en camisetas, tazas y libretas para tenerlas cerca en el día a día.",
    merchAlt:
      "Camiseta clara, taza con la frase «Un paso a la vez» y libreta de tela",
    banner: {
      width: 1516,
      height: 424,
      alt: "Mejores Ideas, desarrollo personal, con el emblema del canal",
    },
    items: [
      {
        title: "Camisetas",
        description: "Las frases del canal en una prenda para todos los días.",
        icon: ShirtIcon,
      },
      {
        title: "Tazas",
        description: "Una frase para acompañar el primer café del día.",
        icon: CoffeeIcon,
      },
      {
        title: "Libretas",
        description: "Frases en la portada y espacio para anotar las tuyas.",
        icon: NotebookPenIcon,
      },
    ],
  },
};

export function getCollection(slug: CollectionSlug) {
  const channel = CHANNEL_STOREFRONTS.find(
    (storefront) => storefront.slug === slug,
  );

  return {
    ...collectionContent[slug],
    assets: `/colecciones/${slug}`,
    name: channel?.name ?? slug,
  };
}

export function getCollectionMetadata(slug: CollectionSlug): Metadata {
  const { assets, description, merchAlt, name } = getCollection(slug);
  const title = `Colección ${name}`;
  const path = `/${slug}`;
  const image = `${assets}/merch.webp`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "es_CO",
      type: "website",
      images: [{ url: image, alt: merchAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: merchAlt }],
    },
  };
}
