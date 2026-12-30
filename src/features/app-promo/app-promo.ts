export const APP_APK_URL = "/downloads/store-fv.apk";

export const APP_PROMO_STORAGE_KEY = "store-fv:app-promo-closed-at";

const REPEAT_AFTER_MS = 7 * 24 * 60 * 60 * 1000;

/** Rutas de compra y acceso: el modal no debe interrumpirlas. */
const QUIET_PATHS = ["/carrito", "/checkout", "/iniciar-sesion", "/registro"];

export function shouldShowAppPromo(
  pathname: string,
  closedAt: string | null,
  now: number,
): boolean {
  const quiet = QUIET_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
  if (quiet) return false;

  const closed = Number(closedAt);
  return !closed || now - closed >= REPEAT_AFTER_MS;
}
