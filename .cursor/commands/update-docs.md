# Actualizar documentación — FV Store (`/update-docs`)

Vitrina **Store FV** en [fv-store-phi.vercel.app](https://fv-store-phi.vercel.app). El checkout no cobra.

Usar con `/update-docs` o cuando el usuario pase un Markdown para alinearlo con el repo.

## Qué hay

- `README.md` y `README.en.md`.
- No hay árbol `docs/es`. Si el usuario no adjunta otro `.md`, trabajar esos dos.

## Qué hacer

1. Corregir ortografía y redacción en el idioma del archivo. En el inglés, no reescribir el español salvo un typo.
2. Contrastar con el código, sin inventar piezas que no existen:
   - `package.json` — `pnpm`, scripts `dev`, `build`, `lint`, `typecheck`. No hay `pnpm test`.
   - Rutas reales: `/`, `/catalogo`, `/tienda`, `/producto/[slug]`, `/carrito`, `/checkout`, `/cuenta`, `/iniciar-sesion`, `/registro`, `/admin`, y `/legal/*`.
   - Catálogo en `src/data/products.ts` y `src/data/categories.ts`.
   - Envío en `src/data/colombia-places.ts`.
   - Sitio: `src/lib/site.ts` (`SITE_NAME` es Store FV, URL pública `https://fv-store-phi.vercel.app`).
   - SEO: `src/app/sitemap.ts`, `src/app/robots.ts`.
3. Dejar claro que es una demo de UI: el botón de pago no cobra.
4. No commitear salvo petición explícita.

Respuesta al usuario en español si no pide otro idioma.
