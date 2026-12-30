# Auditoría web — FV Store (`/auditoria-web`)

SEO, accesibilidad, UI y seguridad de **Store FV**. Es una vitrina: el catálogo está en `src/data/products.ts` y el checkout no cobra (`DemoNoChargeBanner`). No sustituye a `/problems-search`. No corregir ni commitear salvo que el usuario lo pida. Informe en español, P0 a P3.

## Qué correr

```bash
pnpm lint
pnpm typecheck
```

`pnpm lighthouse:local` solo si ya hay `pnpm dev` en el puerto 3000.

## Ejes

1. **SEO** — `metadata` y `metadataBase` en `src/app/layout.tsx`, `src/lib/site.ts` (`https://fv-store-phi.vercel.app`), `src/app/sitemap.ts`, `src/app/robots.ts`, JSON-LD en `src/lib/seo/json-ld.ts` y `ProductJsonLd`. Cada producto del catálogo debe poder salir en el sitemap como `/producto/{slug}`.
2. **Accesibilidad** — teclado y foco en cabecera, catálogo, ficha, carrito y checkout. Precio legible (`AccessiblePrice`). Labels en envío, login y registro. Imágenes de producto con texto alternativo (`imageAlts`).
3. **UI** — recorrido inicio → catálogo → ficha → carrito → checkout. Tallas agotadas no se pueden comprar. Estados vacío del carrito y del catálogo. Móvil y escritorio. El aviso de que no se cobra tiene que verse antes de confirmar.
4. **Seguridad** — nada de `.env` en git. Sesión de cuenta (`src/lib/firebase/`) y de admin (`src/lib/admin/`) sin saltarse la comprobación. Rutas `/api/checkout/*`, `/api/orders` y `/api/admin/*` no deben aceptar un pedido ajeno ni una clave en el cliente. `NEXT_PUBLIC_` solo para lo que puede ser público.

## Informe

Un bloque por eje. Cada hallazgo con archivo y una línea de arreglo. Si un eje está limpio, decirlo en una línea.
