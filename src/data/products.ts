import type { Product } from "@/types/product";

/** Catálogo local — Store FV. */
export const products: Product[] = [
  {
    id: "camiseta-colombia-italia-90-retro",
    slug: "camiseta-colombia-italia-90-retro",
    title: "Camiseta Colombia Italia 90 Retro",
    description:
      "Camiseta retro amarilla de Colombia, inspirada en Italia 90. Tallas S a XL.",
    longDescription:
      "Camiseta retro amarilla de la Selección Colombia con detalles en rojo y azul, inspirada en el icónico diseño de Italia 90. Tela cómoda, corte fan y escudo bordado. Disponible en tallas S, M, L y XL. Envío nacional.",
    price: 65_000,
    compareAtPrice: 75_000,
    currency: "COP",
    categoryId: "cat-camisetas",
    featured: true,
    inStock: true,
    tags: ["colombia", "retro", "italia-90", "camiseta", "mundial"],
    sizes: [
      { label: "S", inStock: true, stock: 50 },
      { label: "M", inStock: true, stock: 50 },
      { label: "L", inStock: true, stock: 50 },
      { label: "XL", inStock: true, stock: 50 },
    ],
    salePrice: 65_000,
  },
];

export const PRIMARY_PRODUCT = products[0]!;

export const PRIMARY_CATALOG_SLUG = PRIMARY_PRODUCT.slug;

export const PRIMARY_CATALOG_ID = PRIMARY_PRODUCT.id;
