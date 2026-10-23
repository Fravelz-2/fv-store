import { PackageIcon } from "lucide-react";

import { cn } from "@/lib/cn";

type ProductImagePlaceholderProps = {
  title?: string;
  className?: string;
  aspectClassName?: string;
};

export function ProductImagePlaceholder({
  title,
  className,
  aspectClassName = "aspect-[4/3]",
}: ProductImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "bg-fv-bg-elevated relative flex items-center justify-center overflow-hidden",
        aspectClassName,
        className,
      )}
      aria-hidden={!title}
      role={title ? "img" : undefined}
      aria-label={title ? `Sin imagen: ${title}` : undefined}
    >
      <div className="text-fv-text-muted flex flex-col items-center gap-2 px-4 text-center">
        <PackageIcon className="size-10 opacity-40" strokeWidth={1.25} />
        <span className="text-xs font-medium tracking-wide uppercase opacity-60">
          Sin imagen
        </span>
      </div>
    </div>
  );
}
