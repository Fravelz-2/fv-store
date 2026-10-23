"use client";

import Link from "next/link";
import { UserIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAccountNav } from "@/features/account/use-account-nav";
import { cn } from "@/lib/cn";
import { isAccountRoute } from "@/lib/nav";

export function AccountHeaderLink({ pathname }: { pathname: string }) {
  const { href, label, shortLabel, loading } = useAccountNav();
  const active = isAccountRoute(pathname);

  return (
    <Button
      variant="ghost"
      size="sm"
      asChild
      className={cn(
        "shrink-0 gap-2 px-2 sm:px-3",
        active && "bg-fv-bg-elevated text-fv-text ring-fv-border ring-1",
      )}
    >
      <Link
        href={href}
        aria-label={loading ? "Cargando cuenta…" : label}
        aria-current={active ? "page" : undefined}
      >
        <UserIcon className="size-5 shrink-0" aria-hidden />
        <span className="hidden min-[380px]:inline sm:hidden">
          {shortLabel}
        </span>
        <span className="hidden sm:inline">{label}</span>
      </Link>
    </Button>
  );
}
