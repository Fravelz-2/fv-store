import type { Metadata } from "next";

import { CatalogPage } from "@/features/catalog/CatalogPage";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Camisetas Colombia, balones y artículos fan para el Mundial.",
};

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    categoria?: string;
    destacados?: string;
  }>;
}) {
  return <CatalogPage searchParams={searchParams} />;
}
