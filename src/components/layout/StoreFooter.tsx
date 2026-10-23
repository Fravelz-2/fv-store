import Link from "next/link";

import { StoreLogo } from "@/components/layout/StoreLogo";
import { PRIMARY_CATALOG_SLUG } from "@/data/products";
import { SITE_COPYRIGHT_YEAR } from "@/lib/site-year";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

const footerLinks = [
  { href: `/producto/${PRIMARY_CATALOG_SLUG}`, label: "Camiseta" },
  { href: "/carrito", label: "Carrito" },
  { href: "/legal/terminos", label: "Términos" },
  { href: "/legal/privacidad", label: "Privacidad" },
  { href: "/legal/envios", label: "Envíos" },
];

export function StoreFooter() {
  return (
    <footer className="border-fv-border bg-fv-bg-elevated mt-auto border-t">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <StoreLogo height={48} />
            <p className="text-fv-text-muted mt-1 text-sm">{SITE_TAGLINE}</p>
            <p className="text-fv-text-muted mt-2 text-xs">
              Envío nacional en Colombia.
            </p>
          </div>
          <nav
            aria-label="Enlaces del pie"
            className="flex flex-wrap gap-x-4 gap-y-2"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-fv-text-muted hover:text-fv-text text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="text-fv-text-muted text-xs">
          © {SITE_COPYRIGHT_YEAR} {SITE_NAME}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
