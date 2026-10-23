import { parseCartItems } from "@/lib/cart/parse-items";
import type { CartItem } from "@/types/product";

const STORAGE_KEY = "tienda-fv-cart";

export function readLocalCart(): CartItem[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return parseCartItems(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function writeLocalCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function clearLocalCart(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
