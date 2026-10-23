import Image from "next/image";

import { getProductImageAlt } from "@/lib/products/assets";
import { resolveProductImageSrc } from "@/lib/products/resolve-image";
import type { ProductImage } from "@/types/product";

function galleryImageKey(image: ProductImage, index: number): string {
  const src = resolveProductImageSrc(image);
  return src || `gallery-${index}`;
}

export function ProductGalleryThumbnails({
  title,
  slug,
  images,
  imageAlts,
  activeIndex,
  onSelect,
}: {
  title: string;
  slug: string;
  images: ProductImage[];
  imageAlts?: string[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-1"
      role="tablist"
      aria-label={`Galería de ${title}`}
    >
      {images.map((image, index) => {
        const isActive = index === activeIndex;
        const thumbnailSrc = resolveProductImageSrc(image);
        const imageKey = galleryImageKey(image, index);
        const alt =
          imageAlts?.[index] ?? getProductImageAlt(slug, index, title);

        return (
          <button
            key={imageKey}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={alt}
            onClick={() => onSelect(index)}
            className={`border-fv-border bg-fv-bg-elevated relative size-16 shrink-0 cursor-pointer overflow-hidden rounded-md border transition-[border-color,box-shadow] duration-200 ${
              isActive
                ? "ring-fv-accent/40 ring-2"
                : "hover:border-fv-accent/30 opacity-80 hover:opacity-100"
            }`}
          >
            <Image
              src={thumbnailSrc}
              alt=""
              fill
              sizes="64px"
              className="object-cover"
            />
          </button>
        );
      })}
    </div>
  );
}
