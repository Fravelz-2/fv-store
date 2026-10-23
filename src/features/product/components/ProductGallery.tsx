"use client";

import { useState } from "react";

import { ProductMedia } from "@/components/product/ProductMedia";
import { ProductGalleryThumbnails } from "@/features/product/components/ProductGalleryThumbnails";
import { getProductImageAlt } from "@/lib/products/assets";
import type { ProductImage } from "@/types/product";

type ProductGalleryProps = {
  title: string;
  slug: string;
  images: ProductImage[];
  imageAlts?: string[];
  transitionName?: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
};

export function ProductGallery({
  title,
  slug,
  images,
  imageAlts,
  transitionName,
  className,
  aspectClassName = "aspect-[4/5]",
  priority = false,
}: ProductGalleryProps) {
  const galleryImages = images.filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = galleryImages[activeIndex] ?? galleryImages[0];
  const activeAlt =
    imageAlts?.[activeIndex] ?? getProductImageAlt(slug, activeIndex, title);

  if (galleryImages.length <= 1) {
    return (
      <ProductMedia
        title={title}
        alt={activeAlt}
        imageUrl={activeImage}
        className={className}
        aspectClassName={aspectClassName}
        imageClassName="object-contain"
        priority={priority}
        transitionName={transitionName}
      />
    );
  }

  return (
    <div className="space-y-3">
      <ProductMedia
        title={title}
        alt={activeAlt}
        imageUrl={activeImage}
        className={className}
        aspectClassName={aspectClassName}
        imageClassName="object-contain"
        priority={priority}
        transitionName={activeIndex === 0 ? transitionName : undefined}
      />

      <ProductGalleryThumbnails
        title={title}
        slug={slug}
        images={galleryImages}
        imageAlts={imageAlts}
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
      />
    </div>
  );
}
