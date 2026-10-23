import type { StoreOrderStatus } from "@/types/order";

export const ORDER_STATUS_LABELS: Record<StoreOrderStatus, string> = {
  pending_confirmation: "Pendiente de confirmación",
  processing: "En preparación",
  shipped: "En camino",
  delivered: "Entregado",
  return_requested: "Devolución solicitada",
  returned: "Devuelto",
  cancelled: "Cancelado",
};

export const ORDER_STATUS_BADGE_VARIANT: Record<
  StoreOrderStatus,
  "default" | "secondary" | "outline" | "success" | "warning"
> = {
  pending_confirmation: "warning",
  processing: "default",
  shipped: "default",
  delivered: "success",
  return_requested: "warning",
  returned: "secondary",
  cancelled: "outline",
};

export function canRequestReturn(status: StoreOrderStatus): boolean {
  return status === "shipped" || status === "delivered";
}
