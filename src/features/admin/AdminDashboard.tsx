"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useReducer } from "react";

import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "@/features/account/components/OrderStatusBadge";
import { formatPrice } from "@/lib/format-price";
import type { AccountOrder } from "@/types/account-order";
import type { StoreOrderStatus } from "@/types/order";

type OrderStats = {
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  currency: string;
};

type DashboardState = {
  orders: AccountOrder[];
  stats: OrderStats | null;
  loading: boolean;
  error: string | null;
  updatingId: string | null;
};

type DashboardAction =
  | { type: "load_start" }
  | {
      type: "load_success";
      orders: AccountOrder[];
      stats: OrderStats | null;
    }
  | { type: "load_error"; error: string }
  | { type: "status_start"; orderId: string }
  | { type: "status_error"; error: string }
  | { type: "status_end" };

const initialState: DashboardState = {
  orders: [],
  stats: null,
  loading: true,
  error: null,
  updatingId: null,
};

function dashboardReducer(
  state: DashboardState,
  action: DashboardAction,
): DashboardState {
  switch (action.type) {
    case "load_start":
      return { ...state, loading: true, error: null };
    case "load_success":
      return {
        ...state,
        loading: false,
        error: null,
        orders: action.orders,
        stats: action.stats,
      };
    case "load_error":
      return { ...state, loading: false, error: action.error };
    case "status_start":
      return { ...state, updatingId: action.orderId, error: null };
    case "status_error":
      return { ...state, updatingId: null, error: action.error };
    case "status_end":
      return { ...state, updatingId: null };
    default:
      return state;
  }
}

const statusOptions: StoreOrderStatus[] = [
  "pending_confirmation",
  "processing",
  "shipped",
  "delivered",
  "return_requested",
  "returned",
  "cancelled",
];

const orderDateFormatter = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "medium",
  timeStyle: "short",
});

export function AdminDashboard() {
  const router = useRouter();
  const [state, dispatch] = useReducer(dashboardReducer, initialState);
  const { orders, stats, loading, error, updatingId } = state;

  const reloadOrders = useCallback(async () => {
    dispatch({ type: "load_start" });

    try {
      const response = await fetch("/api/admin/orders");
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      const data = (await response.json()) as {
        orders?: AccountOrder[];
        stats?: OrderStats;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "No se pudieron cargar los pedidos");
      }

      dispatch({
        type: "load_success",
        orders: data.orders ?? [],
        stats: data.stats ?? null,
      });
    } catch (err) {
      dispatch({
        type: "load_error",
        error: err instanceof Error ? err.message : "Error inesperado",
      });
    }
  }, [router]);

  useEffect(() => {
    void reloadOrders();
  }, [reloadOrders]);

  async function handleStatusChange(orderId: string, status: StoreOrderStatus) {
    dispatch({ type: "status_start", orderId });

    try {
      const response = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, status }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error ?? "No se pudo actualizar el pedido");
      }

      await reloadOrders();
      dispatch({ type: "status_end" });
    } catch (err) {
      dispatch({
        type: "status_error",
        error: err instanceof Error ? err.message : "Error inesperado",
      });
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-fv-text text-3xl font-bold">Ventas</h1>
          <p className="text-fv-text-muted mt-1">
            Pedidos registrados en la tienda.
          </p>
        </div>
        <Button variant="outline" onClick={() => void handleLogout()}>
          Cerrar sesión
        </Button>
      </div>

      {stats && (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="border-fv-border bg-fv-surface rounded-lg border p-5">
            <p className="text-fv-text-muted text-sm">Pedidos totales</p>
            <p className="text-fv-text mt-1 text-2xl font-bold">
              {stats.totalOrders}
            </p>
          </div>
          <div className="border-fv-border bg-fv-surface rounded-lg border p-5">
            <p className="text-fv-text-muted text-sm">Pendientes</p>
            <p className="text-fv-text mt-1 text-2xl font-bold">
              {stats.pendingOrders}
            </p>
          </div>
          <div className="border-fv-border bg-fv-surface rounded-lg border p-5">
            <p className="text-fv-text-muted text-sm">Ingresos (enviado+)</p>
            <p className="text-fv-text mt-1 text-2xl font-bold">
              {formatPrice(stats.totalRevenue, stats.currency)}
            </p>
          </div>
        </div>
      )}

      {loading && <p className="text-fv-text-muted mt-10">Cargando pedidos…</p>}

      {error && (
        <p className="text-fv-negative mt-10 text-sm" role="alert">
          {error}
        </p>
      )}

      {!loading && orders.length === 0 && (
        <p className="text-fv-text-muted mt-10">
          Aún no hay pedidos registrados.
        </p>
      )}

      <div className="mt-10 space-y-4">
        {orders.map((order) => (
          <article
            key={order.id}
            className="border-fv-border bg-fv-surface rounded-lg border p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-fv-text font-semibold">
                  #{order.shopOrderId}
                </p>
                <p className="text-fv-text-muted mt-1 text-sm">
                  {orderDateFormatter.format(new Date(order.createdAt))}
                </p>
                <p className="text-fv-text-muted mt-1 text-sm">
                  {order.shipping.firstName} {order.shipping.lastName} ·{" "}
                  {order.shipping.phone}
                </p>
                <p className="text-fv-text-muted text-sm">
                  {order.shipping.city}, {order.shipping.departmentName}
                </p>
              </div>
              <div className="text-right">
                <OrderStatusBadge status={order.status} />
                <p className="text-fv-text mt-2 font-semibold">
                  {formatPrice(order.total, order.currency)}
                </p>
                <p className="text-fv-text-muted text-xs capitalize">
                  {order.paymentMethod === "cod"
                    ? "Contra entrega (histórico)"
                    : "Mercado Pago"}
                </p>
              </div>
            </div>

            <ul className="text-fv-text-muted mt-4 space-y-1 text-sm">
              {order.lines.map((line) => (
                <li key={`${line.productId}-${line.size ?? "default"}`}>
                  {line.quantity}× {line.title} —{" "}
                  {formatPrice(line.unitPrice * line.quantity, line.currency)}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              <label className="text-fv-text-muted flex w-full flex-col gap-2 text-sm sm:w-auto sm:flex-row sm:items-center">
                <span className="shrink-0">Estado:</span>
                <select
                  className="border-fv-border bg-fv-bg text-fv-text w-full rounded-md border px-2 py-2 text-sm sm:w-auto"
                  value={order.status}
                  disabled={updatingId === order.id}
                  onChange={(event) =>
                    void handleStatusChange(
                      order.id,
                      event.target.value as StoreOrderStatus,
                    )
                  }
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
