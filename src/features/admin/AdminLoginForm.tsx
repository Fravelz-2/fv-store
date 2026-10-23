"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AdminLoginForm() {
  const router = useRouter();
  const [secret, setSecret] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "No se pudo iniciar sesión");
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(event)}
      className="border-fv-border bg-fv-surface mx-auto mt-8 max-w-md rounded-lg border p-6 sm:mt-16"
    >
      <h1 className="text-fv-text text-2xl font-bold">Admin Store FV</h1>
      <p className="text-fv-text-muted mt-2 text-sm">
        Ingresa la clave de administrador configurada en{" "}
        <code className="text-fv-text">ADMIN_SECRET</code>.
      </p>

      <label className="mt-6 block" htmlFor="admin-secret">
        <span className="text-fv-text text-sm font-medium">Clave admin</span>
        <Input
          id="admin-secret"
          type="password"
          value={secret}
          onChange={(event) => setSecret(event.target.value)}
          className="mt-2"
          autoComplete="current-password"
          required
        />
      </label>

      {error && (
        <p className="text-fv-negative mt-3 text-sm" role="alert">
          {error}
        </p>
      )}

      <Button type="submit" className="mt-6 w-full" disabled={submitting}>
        {submitting ? "Entrando…" : "Entrar"}
      </Button>
    </form>
  );
}
