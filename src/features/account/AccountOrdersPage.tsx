"use client";

import Link from "next/link";
import { useState } from "react";

import { ProductMedia } from "@/components/product/ProductMedia";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OrderStatusBadge } from "@/features/account/components/OrderStatusBadge";
import { parseJsonResponse } from "@/lib/api/parse-json-response";
import { formatPrice } from "@/lib/format-price";
import { canRequestReturn } from "@/lib/orders/status";
import type { AccountOrder } from "@/types/account-order";

const orderDateFormatter = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "medium",
  timeStyle: "short",
});

function formatOrderDate(iso: string): string {
  return orderDateFormatter.format(new Date(iso));
}

function OrderCard({
  order,
  onReturnRequested,
}: {
  order: AccountOrder;
  onReturnRequested: (orderId: string) => void;
}) {
  const [showReturnForm, setShowReturnForm] = useState(false);
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleReturnSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch(`/api/account/orders/${order.id}/return`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason }),
      });
      const data = await parseJsonResponse<{ error?: string }>(res);
      if (!res.ok) {
        throw new Error(data.error ?? "No se pudo solicitar la devolución");
      }
      setShowReturnForm(false);
      setReason("");
      onReturnRequested(order.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <article className="border-fv-border bg-fv-surface rounded-lg border p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-fv-text font-semibold">
            Pedido #{order.shopOrderId}
          </p>
          <p className="text-fv-text-muted mt-1 text-sm">
            {formatOrderDate(order.createdAt)}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      <ul className="mt-4 space-y-3">
        {order.lines.map((line) => (
          <li
            key={`${order.id}-${line.productId}`}
            className="flex flex-col gap-2 sm:flex-row sm:gap-3"
          >
            <div className="flex min-w-0 flex-1 gap-3">
              <div className="w-14 shrink-0">
                <ProductMedia
                  title={line.title}
                  imageUrl={line.imageUrl}
                  aspectClassName="aspect-square"
                  className="rounded-md"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{line.title}</p>
                <p className="text-fv-text-muted text-xs">
                  × {line.quantity}
                  {line.size ? ` · Talla ${line.size}` : ""}
                </p>
              </div>
            </div>
            <p className="text-sm font-medium sm:shrink-0 sm:text-right">
              {formatPrice(line.unitPrice * line.quantity, line.currency)}
            </p>
          </li>
        ))}
      </ul>

      <div className="border-fv-border mt-4 flex items-center justify-between border-t pt-4">
        <span className="text-fv-text-muted text-sm">Total</span>
        <span className="font-semibold">
          {formatPrice(order.total, order.currency)}
        </span>
      </div>

      <p className="text-fv-text-muted mt-3 text-xs leading-relaxed">
        Envío a {order.shipping.city}, {order.shipping.departmentName}. Te
        contactaremos por WhatsApp al {order.shipping.phone}.
      </p>

      {order.returnReason && (
        <p className="text-fv-text-muted mt-3 text-sm">
          Motivo de devolución: {order.returnReason}
        </p>
      )}

      {canRequestReturn(order.status) && !showReturnForm && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={() => setShowReturnForm(true)}
        >
          Solicitar devolución
        </Button>
      )}

      {showReturnForm && (
        <form onSubmit={handleReturnSubmit} className="mt-4 space-y-3">
          <label htmlFor={`return-${order.id}`} className="block text-sm">
            Cuéntanos por qué quieres devolver el pedido
          </label>
          <Input
            id={`return-${order.id}`}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Talla incorrecta, producto dañado..."
            minLength={10}
            required
          />
          {error && (
            <p className="text-fv-negative text-sm" role="alert">
              {error}
            </p>
          )}
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={submitting}>
              {submitting ? "Enviando..." : "Enviar solicitud"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowReturnForm(false);
                setError(null);
              }}
            >
              Cancelar
            </Button>
          </div>
        </form>
      )}
    </article>
  );
}

export function AccountOrdersPage({
  initialOrders,
}: {
  initialOrders: AccountOrder[];
}) {
  const [orders, setOrders] = useState(initialOrders);

  function handleReturnRequested(orderId: string) {
    setOrders((current) =>
      current.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: "return_requested",
            }
          : order,
      ),
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center">
        <p className="text-fv-text-muted">
          Aún no tienes pedidos asociados a tu cuenta.
        </p>
        <p className="text-fv-text-muted mt-2 text-sm">
          Inicia sesión antes de comprar para guardar tu historial
          automáticamente.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Explorar tienda</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          onReturnRequested={handleReturnRequested}
        />
      ))}
    </div>
  );
}
