# Tienda FV

[English version](./README.EN.md)

Plantilla de tienda online: inicio, catálogo, ficha de producto y carrito. El checkout de demostración no cobra.

| | |
| --- | --- |
| Autor | [Fravelz](https://github.com/FraVelz) |
| Licencia | No hay archivo de licencia en el repositorio. |
| Sitio | https://fv-store.vercel.app |

## Tecnologías

- Next.js, React, TypeScript, Tailwind CSS
- Firebase
- pnpm

## Estructura base

Esqueleto del repositorio. El contenido interno cambia; estas piezas se mantienen.

```text
src/
  app/          rutas
  components/   interfaz
  features/     áreas de la tienda
  lib/          datos y sesión
  data/         catálogo base
docs/           decisiones
```

## Puesta en marcha

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```
