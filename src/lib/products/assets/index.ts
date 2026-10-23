import type { StaticImageData } from "next/image";

import img01 from "./camiseta-colombia-italia-90-retro/01.jpg";
import img02 from "./camiseta-colombia-italia-90-retro/02.jpg";
import img03 from "./camiseta-colombia-italia-90-retro/03.jpg";
import img04 from "./camiseta-colombia-italia-90-retro/04.jpg";
import img05 from "./camiseta-colombia-italia-90-retro/05.jpg";
import img06 from "./camiseta-colombia-italia-90-retro/06.jpg";

export type ProductGalleryAsset = {
  src: StaticImageData;
  alt: string;
};

/**
 * Order: hero frontal + detail angles first (quality ≥720px), lifestyle last.
 * Spec Camino A: mín. 3 ángulos con alt descriptivo.
 */
const productGalleries = {
  "camiseta-colombia-italia-90-retro": [
    {
      src: img01,
      alt: "Camiseta Colombia Italia 90 retro vista frontal en maniquí",
    },
    {
      src: img04,
      alt: "Camiseta Colombia Italia 90 detalle del escudo FCF bordado",
    },
    {
      src: img05,
      alt: "Camiseta Colombia Italia 90 detalle del logo Adidas trefoil",
    },
    {
      src: img06,
      alt: "Camiseta Colombia Italia 90 detalle de mangas con franjas rojas y azules",
    },
    {
      src: img03,
      alt: "Camiseta Colombia Italia 90 detalle de pecho sobre césped",
    },
    {
      src: img02,
      alt: "Camiseta Colombia Italia 90 en contexto lifestyle",
    },
  ],
} satisfies Record<string, ProductGalleryAsset[]>;

export function getProductGalleryAssets(slug: string): ProductGalleryAsset[] {
  return productGalleries[slug as keyof typeof productGalleries] ?? [];
}

/** @deprecated Prefer getProductGalleryAssets for alt text. */
export function getProductImageAssets(slug: string): StaticImageData[] {
  return getProductGalleryAssets(slug).map((asset) => asset.src);
}

export function getProductImageAlt(
  slug: string,
  index: number,
  fallbackTitle: string,
): string {
  const asset = getProductGalleryAssets(slug)[index];
  return asset?.alt ?? fallbackTitle;
}
