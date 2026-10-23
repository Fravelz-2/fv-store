"use client";

import { Analytics } from "@vercel/analytics/react";

import { AuthProvider } from "@/contexts/auth-context";
import { CartProvider } from "@/contexts/cart-context";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        {children}
        <Analytics />
      </CartProvider>
    </AuthProvider>
  );
}
