import type { MetadataRoute } from "next";

import { CHANNEL_STOREFRONTS } from "@/lib/nav";
import { getProducts } from "@/lib/products/repository";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const now = new Date();
  const products = await getProducts();

  const staticRoutes = [
    "",
    "/catalogo",
    ...CHANNEL_STOREFRONTS.map(({ slug }) => `/${slug}`),
    "/legal/terminos",
    "/legal/privacidad",
    "/legal/envios",
    "/legal/devoluciones",
  ];

  const productRoutes = products.map((product) => `/producto/${product.slug}`);

  return [...staticRoutes, ...productRoutes].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path.startsWith("/legal") ? "monthly" : "weekly",
    priority: path === "" ? 1 : path.startsWith("/legal") ? 0.5 : 0.8,
  }));
}
