import { formatPrice, formatPriceSpoken } from "@/lib/format-price";
import { cn } from "@/lib/cn";

type AccessiblePriceProps = {
  amount: number;
  currency?: string;
  className?: string;
  as?: "p" | "span";
};

/** Visible price with spoken COP label for screen readers. */
export function AccessiblePrice({
  amount,
  currency = "COP",
  className,
  as: Tag = "span",
}: AccessiblePriceProps) {
  return (
    <Tag
      className={cn(className)}
      aria-label={formatPriceSpoken(amount, currency)}
    >
      {formatPrice(amount, currency)}
    </Tag>
  );
}
