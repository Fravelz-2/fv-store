"use client";

import { useRouter } from "next/navigation";
import { SearchIcon } from "lucide-react";
import { useCallback, useState } from "react";

import { Input } from "@/components/ui/input";
import { PRIMARY_CATALOG_SLUG } from "@/data/products";
import { cn } from "@/lib/cn";

type ProductSearchInputProps = {
  id: string;
  className?: string;
  defaultValue?: string;
  showIcon?: boolean;
  placeholder?: string;
};

export function ProductSearchInput({
  id,
  className,
  defaultValue = "",
  showIcon = true,
  placeholder = "Buscar productos...",
}: ProductSearchInputProps) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultValue);

  const submit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const q = query.trim();
      router.push(
        q
          ? `/catalogo?q=${encodeURIComponent(q)}`
          : `/producto/${PRIMARY_CATALOG_SLUG}`,
      );
    },
    [query, router],
  );

  return (
    <form onSubmit={submit} className={cn("relative", className)}>
      {showIcon && (
        <SearchIcon
          className="text-fv-text-muted pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
          aria-hidden
        />
      )}
      <Input
        id={id}
        type="search"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className={showIcon ? "pl-9" : undefined}
        aria-label="Buscar productos"
      />
    </form>
  );
}
