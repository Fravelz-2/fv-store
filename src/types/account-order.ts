import type { StoreOrder } from "@/types/order";

/** Client-safe order view — ownership is enforced server-side, not via `uid` in the bundle. */
export type AccountOrder = Omit<StoreOrder, "uid">;

function toAccountOrder(order: StoreOrder): AccountOrder {
  const { uid, ...accountOrder } = order;
  void uid;
  return accountOrder;
}

export function toAccountOrders(orders: StoreOrder[]): AccountOrder[] {
  return orders.map(toAccountOrder);
}
