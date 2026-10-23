import Image, { type StaticImageData } from "next/image";
import { ViewTransition } from "react";

import { cn } from "@/lib/cn";

import { ProductImagePlaceholder } from "./ProductImagePlaceholder";

type ProductMediaProps = {
  title: string;
  imageUrl?: string | StaticImageData;
  alt?: string;
  className?: string;
  aspectClassName?: string;
  imageClassName?: string;
  priority?: boolean;
  transitionName?: string;
};

export function ProductMedia({
  title,
  imageUrl,
  alt,
  className,
  aspectClassName = "aspect-[4/3]",
  imageClassName = "object-cover",
  priority = false,
  transitionName,
}: ProductMediaProps) {
  const media = !imageUrl ? (
    <ProductImagePlaceholder
      title={title}
      className={className}
      aspectClassName={aspectClassName}
    />
  ) : (
    <div
      className={cn(
        "bg-fv-bg-elevated relative overflow-hidden",
        aspectClassName,
        className,
      )}
    >
      <Image
        src={imageUrl}
        alt={alt ?? title}
        fill
        priority={priority}
        className={imageClassName}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </div>
  );

  if (!transitionName) {
    return media;
  }

  return (
    <ViewTransition name={transitionName} share="morph">
      {media}
    </ViewTransition>
  );
}
