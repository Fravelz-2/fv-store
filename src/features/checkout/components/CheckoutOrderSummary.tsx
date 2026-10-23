import { ProductMedia } from "@/components/product/ProductMedia";
import { AccessiblePrice } from "@/components/ui/accessible-price";
import { cartLineKey } from "@/lib/cart/cart-line-key";
import type { CartLine } from "@/lib/cart/build-lines";
import { cn } from "@/lib/cn";

type CheckoutOrderSummaryProps = {
  lines: CartLine[];
  subtotal: number;
  currency: string;
  shippingAmount: number | null;
  loadingQuote: boolean;
  total: number;
};

export function CheckoutOrderSummary({
  lines,
  subtotal,
  currency,
  shippingAmount,
  loadingQuote,
  total,
}: CheckoutOrderSummaryProps) {
  return (
    <aside className="order-2 lg:order-none lg:col-span-2">
      <div className="border-fv-border bg-fv-surface rounded-lg border p-6 lg:sticky lg:top-24 lg:self-start">
        <h2 className="text-fv-text text-lg font-semibold">Resumen</h2>
        <ul className="mt-4 space-y-4">
          {lines.map(({ item, product, subtotal: lineSubtotal }) => (
            <li key={cartLineKey(item)} className="flex gap-3">
              <div className="w-16 shrink-0">
                <ProductMedia
                  title={product.title}
                  alt={product.imageAlts?.[0]}
                  imageUrl={product.images?.[0]}
                  aspectClassName="aspect-square"
                  className="rounded-md"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{product.title}</p>
                <p className="text-fv-text-muted text-xs">
                  × {item.quantity}
                  {item.size ? ` · Talla ${item.size}` : ""}
                </p>
              </div>
              <AccessiblePrice
                amount={lineSubtotal}
                currency={product.currency}
                as="p"
                className="shrink-0 text-sm font-medium"
              />
            </li>
          ))}
        </ul>
        <div className="border-fv-border mt-6 space-y-2 border-t pt-4 text-sm">
          <div className="flex justify-between">
            <span className="text-fv-text-muted">Subtotal</span>
            <AccessiblePrice amount={subtotal} currency={currency} />
          </div>
          <div className="flex justify-between">
            <span className="text-fv-text-muted">Envío estimado</span>
            <span>
              {loadingQuote ? (
                "Calculando..."
              ) : shippingAmount != null ? (
                <AccessiblePrice amount={shippingAmount} currency={currency} />
              ) : (
                "—"
              )}
            </span>
          </div>
        </div>
        <div
          className={cn(
            "border-fv-border mt-4 flex items-center justify-between border-t pt-4",
          )}
        >
          <span className="font-semibold">Total (demo)</span>
          <AccessiblePrice
            amount={total}
            currency={currency}
            as="span"
            className="text-xl font-bold"
          />
        </div>
        <p className="text-fv-text-muted mt-3 text-xs leading-relaxed">
          Totales orientativos. En Camino A no se cobra ni se confirma envío
          real.
        </p>
      </div>
    </aside>
  );
}
