import Link from "next/link";

import { cn } from "@/lib/cn";
import { SITE_NAME } from "@/lib/site";

export type LegalSection = {
  title: string;
  paragraphs: string[];
};

type LegalPageLayoutProps = {
  title: string;
  description: string;
  sections: LegalSection[];
  className?: string;
};

const legalNav = [
  { href: "/legal/terminos", label: "Términos" },
  { href: "/legal/privacidad", label: "Privacidad" },
  { href: "/legal/envios", label: "Envíos" },
  { href: "/legal/devoluciones", label: "Devoluciones" },
];

export function LegalPageLayout({
  title,
  description,
  sections,
  className,
}: LegalPageLayoutProps) {
  return (
    <div
      className={cn("mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8", className)}
    >
      <nav className="text-fv-text-muted mb-6 text-sm">
        <Link href="/" className="hover:text-fv-text">
          Inicio
        </Link>
        <span className="mx-2">/</span>
        <span className="text-fv-text">Legal</span>
      </nav>

      <h1 className="text-fv-text text-2xl font-bold sm:text-3xl">{title}</h1>
      <p className="text-fv-text-muted mt-2 text-sm">{description}</p>
      <p className="text-fv-text-muted mt-1 text-xs">
        {SITE_NAME} — última actualización: junio 2026. Texto orientativo;
        consulta asesoría legal antes de operar a escala.
      </p>

      <nav
        aria-label="Páginas legales"
        className="border-fv-border mt-8 flex scrollbar-none flex-wrap gap-2 overflow-x-auto overscroll-x-contain border-b pb-6"
      >
        {legalNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-fv-text-muted hover:text-fv-accent-text rounded-md px-2 py-1 text-sm transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="prose-fv mt-8 space-y-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-fv-text text-xl font-semibold">
              {section.title}
            </h2>
            <div className="text-fv-text-muted mt-3 space-y-3 text-sm leading-relaxed">
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
