export const ADMIN_SESSION_COOKIE = "fv-admin-session";

export function getAdminSecret(): string | null {
  const secret = process.env.ADMIN_SECRET?.trim();
  return secret || null;
}

export function isAdminConfigured(): boolean {
  return Boolean(getAdminSecret());
}
