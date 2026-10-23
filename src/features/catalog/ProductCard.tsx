import Link from "next/link";

import { ProductMedia } from "@/components/product/ProductMedia";
import { AccessiblePrice } from "@/components/ui/accessible-price";
import { Badge } from "@/components/ui/badge";
import { getProductPrimaryImage } from "@/lib/products/resolve-image";
import { cn } from "@/lib/cn";
import { NAV_FORWARD, productViewTransitionName } from "@/lib/view-transitions";
import type { Category, Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  category?: Category;
  className?: string;
};

export function ProductCard({
  product,
  category,
  className,
}: ProductCardProps) {
  const primaryImage = getProductPrimaryImage(product);

  return (
    <Link
      href={`/producto/${product.slug}`}
      transitionTypes={[NAV_FORWARD]}
      className={cn(
        "group border-fv-border bg-fv-surface flex flex-col overflow-hidden rounded-lg border",
        "transition-[border-color,box-shadow] duration-200 ease-out",
        "motion-safe:hover:border-fv-accent/40 motion-safe:hover:-translate-y-0.5",
        "motion-safe:hover:shadow-md motion-safe:hover:shadow-black/10",
        className,
      )}
    >
      <ProductMedia
        title={product.title}
        alt={product.imageAlts?.[0]}
        imageUrl={primaryImage}
        aspectClassName="aspect-[4/5]"
        transitionName={productViewTransitionName(product.slug)}
      />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          {category && (
            <p className="text-fv-text-muted text-xs">{category.name}</p>
          )}
          <h3
            className={cn(
              "text-fv-text mt-1 line-clamp-2 font-semibold",
              "group-hover:text-fv-accent-text transition-colors duration-200",
            )}
          >
            {product.title}
          </h3>
          <p className="text-fv-text-muted mt-1 line-clamp-2 text-sm">
            {product.description}
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2">
          <AccessiblePrice
            amount={product.price}
            currency={product.currency}
            as="p"
            className="text-fv-text text-lg font-bold"
          />
          {!product.inStock ? (
            <Badge variant="warning">Agotado</Badge>
          ) : (
            <Badge variant="success">Disponible</Badge>
          )}
        </div>
      </div>
    </Link>
  );
}
