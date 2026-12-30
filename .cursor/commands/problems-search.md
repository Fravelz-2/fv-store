# Problemas — FV Store (`/problems-search`)

Auditoría de **esta** tienda Next.js (Store FV, demo de UI). Informe en español, de P0 a P3, con archivo o salida de comando por hallazgo. No commitear ni corregir salvo que el usuario lo pida.

## Qué correr

Desde la raíz:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

`pnpm format:check` si el formato puede estar sucio. No hay script `test`. El build usa `NEXT_PUBLIC_SITE_URL` si existe; si no, el fallback de `src/lib/site.ts` es `https://fv-store-phi.vercel.app`.

## Qué revisar

| Nivel | Qué buscar |
|---|---|
| **P0** | Build o lint rojos. Secretos en git (`.env`, `.env.local`, claves de Firebase Admin). El checkout simulando un cobro real |
| **P1** | Slug de `src/data/products.ts` sin ficha en `/producto/[slug]`. `categoryId` que no está en `src/data/categories.ts`. Metadata, `sitemap.ts` o `robots.ts` rotos. Auth de `/admin` o `/cuenta` que deje pasar sin sesión |
| **P2** | Carrito (`src/lib/cart/`, `src/contexts/cart-context.tsx`) que pierda talla o cantidad. Envío (`src/lib/shipping/colombia.ts`) con departamento sin ciudades. Componentes de una sola feature metidos en `src/components/` (regla `component-scope`) |
| **P3** | Nombres, comentarios, README que aún hable de otro proyecto o de un marketplace con vendedores |

Rutas de la tienda: `/`, `/catalogo`, `/tienda`, `/producto/[slug]`, `/carrito`, `/checkout`, `/cuenta`, `/cuenta/pedidos`, `/iniciar-sesion`, `/registro`, `/admin`, `/legal/terminos`, `/legal/privacidad`, `/legal/envios`, `/legal/devoluciones`.

No inventar problemas. Si algo es una hipótesis, marcarlo y decir qué habría que comprobar.
