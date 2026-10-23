"use client";

import Link from "next/link";
import { useMemo, useReducer, useState } from "react";

import { Button } from "@/components/ui/button";
import { PRIMARY_CATALOG_SLUG } from "@/data/products";
import { CheckoutOrderSummary } from "@/features/checkout/components/CheckoutOrderSummary";
import { CheckoutShippingForm } from "@/features/checkout/components/CheckoutShippingForm";
import { CheckoutSuccessView } from "@/features/checkout/components/CheckoutSuccessView";
import { DemoNoChargeBanner } from "@/features/checkout/components/DemoNoChargeBanner";
import {
  buildQuoteLines,
  checkoutFormReducer,
  initialCheckoutFormState,
  type CheckoutDepartment,
  type CheckoutSuccessState,
} from "@/features/checkout/checkout-state";
import { useCart } from "@/contexts/cart-context";
import { buildCartLines } from "@/lib/cart/build-lines";
import type { Product } from "@/types/product";

type CheckoutPageContentProps = {
  products: Product[];
  departments: CheckoutDepartment[];
};

function createDemoReference(): string {
  const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `DEMO-${suffix}`;
}

export function CheckoutPageContent({
  products,
  departments,
}: CheckoutPageContentProps) {
  const { items, clearCart } = useCart();
  const [formState, dispatch] = useReducer(
    checkoutFormReducer,
    initialCheckoutFormState,
  );
  const [success, setSuccess] = useState<CheckoutSuccessState | null>(null);
  const [cities, setCities] = useState<string[]>([]);

  const productMap = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products],
  );
  const lines = useMemo(
    () => buildCartLines(items, productMap),
    [items, productMap],
  );

  const subtotal = lines.reduce((sum, line) => sum + line.subtotal, 0);
  const currency = lines[0]?.product.currency ?? "COP";
  const total = subtotal + (formState.shippingAmount ?? 0);

  async function handleDepartmentChange(code: string) {
    dispatch({ type: "department_change", code });
    setCities([]);

    if (!code) return;

    const response = await fetch(`/api/checkout/cities?department=${code}`);
    const data = (await response.json()) as { cities?: string[] };
    setCities(data.cities ?? []);
  }

  async function handleCityChange(nextCity: string) {
    dispatch({ type: "city_change", city: nextCity });

    if (!formState.departmentCode || !nextCity || lines.length === 0) {
      dispatch({ type: "quote_result", amount: null });
      return;
    }

    dispatch({ type: "quote_loading", loading: true });

    try {
      const response = await fetch("/api/checkout/shipping-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          departmentCode: formState.departmentCode,
          city: nextCity,
          lines: buildQuoteLines(lines),
        }),
      });
      const data = (await response.json()) as { amount?: number };
      dispatch({
        type: "quote_result",
        amount: data.amount ?? null,
      });
    } catch {
      dispatch({ type: "quote_result", amount: null });
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!formState.acceptTerms) {
      dispatch({
        type: "submit_error",
        message: "Debes aceptar los términos y condiciones.",
      });
      return;
    }

    dispatch({ type: "submit_start" });

    // Camino A: simulación local — sin API de pedidos, sin PII persistida, sin cobro.
    clearCart();
    setSuccess({
      demo: true,
      shopOrderId: createDemoReference(),
    });
  }

  if (lines.length === 0 && !success) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-fv-text text-2xl font-bold">Checkout</h1>
        <p className="text-fv-text-muted mt-2">
          No hay productos en el carrito. Añade camisetas antes de continuar.
        </p>
        <Button asChild className="mt-6">
          <Link href={`/producto/${PRIMARY_CATALOG_SLUG}`}>Ver camiseta</Link>
        </Button>
      </div>
    );
  }

  if (success) {
    return (
      <CheckoutSuccessView
        shopOrderId={success.shopOrderId}
        storeOrderId={success.storeOrderId}
        demo={success.demo}
      />
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-fv-text text-3xl font-bold">Checkout</h1>
      <p className="text-fv-text-muted mt-2">
        Completa el formulario de envío para simular el flujo. No se cobra.
      </p>

      <DemoNoChargeBanner className="mt-6" />

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <CheckoutShippingForm
          className="order-1 lg:order-none"
          departments={departments}
          cities={cities}
          departmentCode={formState.departmentCode}
          city={formState.city}
          acceptTerms={formState.acceptTerms}
          submitting={formState.submitting}
          error={formState.error}
          onDepartmentChange={(code) => void handleDepartmentChange(code)}
          onCityChange={(nextCity) => void handleCityChange(nextCity)}
          onAcceptTermsChange={(value) =>
            dispatch({ type: "accept_terms", value })
          }
          onSubmit={handleSubmit}
        />

        <CheckoutOrderSummary
          lines={lines}
          subtotal={subtotal}
          currency={currency}
          shippingAmount={formState.shippingAmount}
          loadingQuote={formState.loadingQuote}
          total={total}
        />
      </div>
    </div>
  );
}
