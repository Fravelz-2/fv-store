export const APP_APK_URL = "/downloads/store-fv.apk";

/** Rutas de compra y acceso: el modal no debe interrumpirlas. */
const QUIET_PATHS = ["/carrito", "/checkout", "/iniciar-sesion", "/registro"];

export function shouldShowAppPromo(pathname: string): boolean {
  return !QUIET_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}
