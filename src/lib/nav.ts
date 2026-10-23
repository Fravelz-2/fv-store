export function isNavLinkActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isCartRoute(pathname: string): boolean {
  return pathname === "/carrito" || pathname.startsWith("/checkout");
}

export function isAccountRoute(pathname: string): boolean {
  return (
    pathname.startsWith("/cuenta") ||
    pathname === "/iniciar-sesion" ||
    pathname === "/registro"
  );
}
