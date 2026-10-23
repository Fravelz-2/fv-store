import { parseCartItems } from "@/lib/cart/parse-items";
import type { CartItem } from "@/types/product";

export async function fetchCloudCart(): Promise<CartItem[]> {
  const response = await fetch("/api/cart", { credentials: "same-origin" });
  if (!response.ok) {
    throw new Error("No se pudo cargar el carrito en la nube.");
  }

  const data = (await response.json()) as { items?: unknown };
  return parseCartItems(data.items);
}

export async function saveCloudCart(items: CartItem[]): Promise<void> {
  const response = await fetch("/api/cart", {
    method: "PUT",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items }),
  });

  if (!response.ok) {
    throw new Error("No se pudo guardar el carrito en la nube.");
  }
}
