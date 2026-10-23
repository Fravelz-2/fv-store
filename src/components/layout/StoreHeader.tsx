"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SearchIcon, ShoppingCartIcon } from "lucide-react";
import { useState } from "react";

import { StoreLogo } from "@/components/layout/StoreLogo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { ProductSearchInput } from "@/features/catalog/ProductSearchInput";
import { AccountHeaderLink } from "@/features/account/components/AccountHeaderLink";
import { PRIMARY_CATALOG_SLUG } from "@/data/products";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/cart-context";
import { cn } from "@/lib/cn";
import { isCartRoute, isNavLinkActive } from "@/lib/nav";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: `/producto/${PRIMARY_CATALOG_SLUG}`, label: "Camiseta" },
];

function navLinkClassName(isActive: boolean, mobile = false) {
  return cn(
    mobile
      ? "flex min-h-11 shrink-0 items-center justify-center rounded-lg px-3 text-center text-sm font-medium"
      : "rounded-lg px-2 py-2 text-sm font-medium lg:px-3",
    isActive
      ? "bg-fv-bg-elevated text-fv-text ring-fv-border font-semibold ring-1"
      : "text-fv-text-muted hover:bg-fv-surface/70 hover:text-fv-text",
    "transition-colors",
  );
}

export function StoreHeader() {
  const { count } = useCart();
  const pathname = usePathname();
  const cartActive = isCartRoute(pathname);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <header
      className="border-fv-border bg-fv-bg sticky top-0 z-40 border-b"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-1 px-4 sm:gap-2 sm:px-6 lg:gap-4 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="Store FV, inicio"
        >
          <StoreLogo />
        </Link>

        <div className="hidden min-w-0 flex-1 justify-center px-1 md:flex md:px-4 lg:px-6">
          <ProductSearchInput
            id="header-search"
            className="w-full max-w-sm lg:max-w-md xl:max-w-lg"
            placeholder="Buscar camisetas..."
          />
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1 lg:gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Buscar productos"
            aria-expanded={mobileSearchOpen}
            onClick={() => setMobileSearchOpen((open) => !open)}
          >
            <SearchIcon className="size-5" />
          </Button>

          <nav
            aria-label="Navegación principal (escritorio)"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((link) => {
              const isActive = isNavLinkActive(pathname, link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={navLinkClassName(isActive)}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden sm:block">
            <ThemeToggle />
          </div>

          <AccountHeaderLink pathname={pathname} />

          <Button
            variant="ghost"
            size="icon"
            asChild
            className={cn(
              "relative",
              cartActive &&
                "bg-fv-bg-elevated text-fv-text ring-fv-border ring-1",
            )}
          >
            <Link
              href="/carrito"
              aria-label={`Carrito (${count} artículos)`}
              aria-current={cartActive ? "page" : undefined}
            >
              <ShoppingCartIcon className="size-5" />
              {count > 0 && (
                <span className="bg-fv-accent text-primary-foreground absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full text-[10px] font-bold">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </Link>
          </Button>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="border-fv-border border-t px-4 py-3 md:hidden">
          <ProductSearchInput
            id="header-search-mobile"
            className="w-full"
            placeholder="Buscar camisetas..."
          />
        </div>
      )}

      <nav
        aria-label="Navegación principal (móvil)"
        className="border-fv-border flex scrollbar-none items-center gap-2 overflow-x-auto overscroll-x-contain border-t px-4 py-2 lg:hidden"
      >
        {navLinks.map((link) => {
          const isActive = isNavLinkActive(pathname, link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={navLinkClassName(isActive, true)}
              aria-current={isActive ? "page" : undefined}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
