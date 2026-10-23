"use client";

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

import { useAuth } from "@/contexts/auth-context";
import { fetchCloudCart, saveCloudCart } from "@/lib/cart/api";
import {
  clearLocalCart,
  readLocalCart,
  writeLocalCart,
} from "@/lib/cart/local-storage";
import { mergeCartItems } from "@/lib/cart/merge";
import { matchesCartLine } from "@/lib/cart/cart-line-key";
import { isFirebaseClientConfigured } from "@/lib/firebase/config";
import type { CartItem } from "@/types/product";

type CartContextValue = {
  items: CartItem[];
  count: number;
  addItem: (productId: string, quantity?: number, size?: string) => void;
  removeItem: (productId: string, size?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string) => void;
  clearCart: () => void;
  hasItem: (productId: string, size?: string) => boolean;
};

type StorageMode = "local" | "cloud";

const CartContext = createContext<CartContextValue | null>(null);
const EMPTY_CART: CartItem[] = [];

const listeners = new Set<() => void>();
let memoryCart: CartItem[] = EMPTY_CART;
let storageMode: StorageMode = "local";
let cloudUid: string | null = null;
let cartReady = !isFirebaseClientConfigured();
let announceHandler: ((message: string) => void) | null = null;

function getCartSnapshot(): CartItem[] {
  if (!cartReady) return EMPTY_CART;
  return memoryCart;
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  return () => listeners.delete(onStoreChange);
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function announce(message: string) {
  announceHandler?.(message);
}

function setCartItems(
  updater: CartItem[] | ((prev: CartItem[]) => CartItem[]),
) {
  if (!cartReady) return;

  const prev = memoryCart;
  const next = typeof updater === "function" ? updater(prev) : updater;
  memoryCart = next;
  emitChange();

  if (storageMode === "local") {
    writeLocalCart(next);
    return;
  }

  if (cloudUid) {
    void saveCloudCart(next).catch((error) => {
      console.warn("Failed to save cart to cloud:", error);
    });
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const firebaseConfigured = isFirebaseClientConfigured();
  const [liveMessage, setLiveMessage] = useState("");

  useEffect(() => {
    announceHandler = setLiveMessage;
    return () => {
      announceHandler = null;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function syncCartWithAuth() {
      if (firebaseConfigured && loading) {
        cartReady = false;
        emitChange();
        return;
      }

      const uid = user?.uid ?? null;

      if (!uid || !firebaseConfigured) {
        storageMode = "local";
        cloudUid = null;
        memoryCart = readLocalCart();
        cartReady = true;
        emitChange();
        return;
      }

      storageMode = "cloud";
      cloudUid = uid;
      cartReady = false;
      emitChange();

      try {
        const localItems = readLocalCart();
        const cloudItems = await fetchCloudCart();
        if (cancelled) return;

        const merged = mergeCartItems(localItems, cloudItems);
        clearLocalCart();
        await saveCloudCart(merged);
        if (cancelled) return;

        memoryCart = merged;
        cartReady = true;
        emitChange();
      } catch (error) {
        console.warn("Cart cloud sync error:", error);
        if (cancelled) return;

        storageMode = "local";
        cloudUid = null;
        memoryCart = readLocalCart();
        cartReady = true;
        emitChange();
      }
    }

    void syncCartWithAuth();

    return () => {
      cancelled = true;
    };
  }, [user?.uid, loading, firebaseConfigured]);

  const items = useSyncExternalStore(
    subscribe,
    getCartSnapshot,
    getServerSnapshot,
  );

  const addItem = useCallback(
    (productId: string, quantity = 1, size?: string) => {
      setCartItems((prev) => {
        const existing = prev.find((item) =>
          matchesCartLine(item, productId, size),
        );
        const nextQuantity = (existing?.quantity ?? 0) + quantity;
        announce(
          size
            ? `Producto añadido al carrito. Talla ${size}. Cantidad ${nextQuantity}.`
            : `Producto añadido al carrito. Cantidad ${nextQuantity}.`,
        );
        if (existing) {
          return prev.map((item) =>
            matchesCartLine(item, productId, size)
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }
        return [...prev, { productId, quantity, ...(size ? { size } : {}) }];
      });
    },
    [],
  );

  const removeItem = useCallback((productId: string, size?: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !matchesCartLine(item, productId, size)),
    );
    announce(
      size
        ? `Producto eliminado del carrito. Talla ${size}.`
        : "Producto eliminado del carrito.",
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, size?: string) => {
      if (quantity <= 0) {
        setCartItems((prev) =>
          prev.filter((item) => !matchesCartLine(item, productId, size)),
        );
        announce("Producto eliminado del carrito.");
        return;
      }
      setCartItems((prev) =>
        prev.map((item) =>
          matchesCartLine(item, productId, size) ? { ...item, quantity } : item,
        ),
      );
      announce(
        size
          ? `Cantidad actualizada a ${quantity}. Talla ${size}.`
          : `Cantidad actualizada a ${quantity}.`,
      );
    },
    [],
  );

  const clearCart = useCallback(() => {
    setCartItems(EMPTY_CART);
    announce("Carrito vaciado.");
  }, []);

  const hasItem = useCallback(
    (productId: string, size?: string) =>
      items.some((item) => matchesCartLine(item, productId, size)),
    [items],
  );

  const count = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      count,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      hasItem,
    }),
    [items, count, addItem, removeItem, updateQuantity, clearCart, hasItem],
  );

  return (
    <CartContext value={value}>
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>
      {children}
    </CartContext>
  );
}

export function useCart(): CartContextValue {
  const ctx = use(CartContext);
  if (!ctx) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }
  return ctx;
}
