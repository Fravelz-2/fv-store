export const CHANNEL_STOREFRONTS = [
  {
    slug: "fravelz-games",
    name: "Fravelz Games",
    description: "Ropa del personaje y del canal",
  },
  {
    slug: "fravelz",
    name: "Fravelz",
    description: "Ropa de programación, Linux y terminal",
  },
  {
    slug: "mejores-ideas",
    name: "Mejores Ideas",
    description: "Frases en ropa, tazas y libretas",
  },
] as const;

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
