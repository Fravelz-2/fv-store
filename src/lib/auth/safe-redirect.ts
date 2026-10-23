const ALLOWED_REDIRECT_PREFIXES = ["/cuenta", "/checkout", "/carrito"] as const;

export function sanitizeAuthRedirect(
  next: string | null,
  fallback = "/cuenta/pedidos",
): string {
  if (!next || !next.startsWith("/") || next.startsWith("//")) {
    return fallback;
  }

  if (next.includes("\\") || next.includes("..")) {
    return fallback;
  }

  const path = next.split("?")[0] ?? next;
  const allowed = ALLOWED_REDIRECT_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  );

  return allowed ? next : fallback;
}
