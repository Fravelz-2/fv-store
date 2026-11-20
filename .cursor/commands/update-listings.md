# Catálogo de FV Store (`/update-listings`)

Tienda **Store FV** (`tienda-fv`). El catálogo vive en código, no en Firestore. El checkout es una demo: no cobra.

Usar cuando el usuario cree o edite un producto, una categoría o los lugares de envío en Colombia.

## Qué leer

- `src/types/product.ts` — `Product`, `Category`, `ProductSize`.
- `src/data/products.ts` — el array `products`. Slug único. `categoryId` tiene que existir en `categories`.
- `src/data/categories.ts` — `id`, `slug`, `name`, `description`.
- `src/data/colombia-places.ts` y `src/lib/shipping/colombia.ts` — departamentos, ciudades y el estimado de envío.
- `src/lib/products/repository.ts` — la tienda lee el catálogo desde aquí (`getProducts`, `getProductBySlug`).

## Qué hacer

1. Precio en pesos (`COP`), número entero. Si hay oferta, `salePrice` no puede superar a `price` ni a `compareAtPrice`.
2. Cada producto lleva `slug` único. La ficha pública es `/producto/[slug]`.
3. Tallas en `sizes` (`label`, `inStock`, `stock`). Si no hay talla, no inventar un selector.
4. Imágenes locales pasan por `src/lib/products/attach-local-images.ts`. Una URL remota tiene que estar permitida en `next.config.ts`.
5. El sitemap (`src/app/sitemap.ts`) arma `/producto/{slug}` desde `getProducts()`. No hace falta una lista aparte.
6. Corregir ortografía en español de títulos y descripciones.
7. No convertir esto en un marketplace de vendedores, ni mover el catálogo a Firestore.

## Resultado

Catálogo tipado, slugs que abren ficha, categorías que existen y envíos que salen de `colombia-places`. Sin commit salvo que el usuario lo pida.
