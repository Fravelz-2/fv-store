"use client";

import { useAuth } from "@/contexts/auth-context";

export function useAccountNav() {
  const { user, loading } = useAuth();

  return {
    href: user ? "/cuenta/pedidos" : "/iniciar-sesion",
    label: user ? "Mi cuenta" : "Iniciar sesión",
    shortLabel: user ? "Cuenta" : "Entrar",
    loading,
  };
}
