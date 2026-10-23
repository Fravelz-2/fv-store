import { redirect } from "next/navigation";

import { ProductCard } from "@/features/catalog/ProductCard";
import { categories } from "@/data/categories";
import {
  getPrimaryProduct,
  getProducts,
  searchProducts,
} from "@/lib/products/repository";

type CatalogPageProps = {
  searchParams: Promise<{
    q?: string;
    categoria?: string;
    destacados?: string;
  }>;
};

export async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const categorySlug = params.categoria;
  const onlyFeatured = params.destacados === "1";

  const hasFilters = Boolean(query || categorySlug || onlyFeatured);

  const primaryProduct = await getPrimaryProduct();

  if (!hasFilters) {
    redirect(`/producto/${primaryProduct.slug}`);
  }

  const allProducts = await getProducts();
  let filtered = query ? await searchProducts(query) : [...allProducts];

  if (categorySlug) {
    const category = categories.find((c) => c.slug === categorySlug);
    if (category) {
      filtered = filtered.filter((p) => p.categoryId === category.id);
    }
  }

  if (onlyFeatured) {
    filtered = filtered.filter((p) => p.featured);
  }

  const category = categories.find((c) => c.id === primaryProduct.categoryId);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-fv-text text-3xl font-bold">Catálogo</h1>
      <p className="text-fv-text-muted mt-2">
        {filtered.length} producto{filtered.length !== 1 ? "s" : ""}
        {query ? ` para «${query}»` : ""}
      </p>

      {filtered.length === 0 ? (
        <p className="text-fv-text-muted mt-10 text-center">
          Sin resultados para tu búsqueda.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              category={category}
            />
          ))}
        </div>
      )}
    </div>
  );
}
