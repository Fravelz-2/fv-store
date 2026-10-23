"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/cn";

const links = [{ href: "/cuenta/pedidos", label: "Mis pedidos" }];

export function AccountShell({
  children,
  email,
}: {
  children: React.ReactNode;
  email?: string | null;
}) {
  const router = useRouter();
  const { signOut } = useAuth();

  async function handleSignOut() {
    await signOut();
    router.replace("/");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-fv-text text-3xl font-bold">Mi cuenta</h1>
          {email && <p className="text-fv-text-muted mt-1 text-sm">{email}</p>}
        </div>
        <Button
          variant="outline"
          onClick={() => void handleSignOut()}
          className="w-full sm:w-auto"
        >
          Cerrar sesión
        </Button>
      </div>

      <nav
        aria-label="Secciones de cuenta"
        className="border-fv-border mt-8 flex scrollbar-none gap-2 overflow-x-auto overscroll-x-contain border-b pb-3"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              "bg-fv-bg-elevated text-fv-text ring-fv-border ring-1",
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="mt-8">{children}</div>
    </div>
  );
}
