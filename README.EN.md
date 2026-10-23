# Tienda FV

[Versión en español](./README.md)

Online store template: home, catalog, product page, and cart. The demo checkout does not charge.

| | |
| --- | --- |
| Autor | [Fravelz](https://github.com/FraVelz) |
| Licencia | This repository does not include a license file. |
| Sitio | https://fv-store.vercel.app |

## Stack

- Next.js, React, TypeScript, Tailwind CSS
- Firebase
- pnpm

## Base layout

Repository skeleton. Inner files change; these pieces stay.

```text
src/
  app/          routes
  components/   UI
  features/     store areas
  lib/          data and session
  data/         base catalog
docs/           decisions
```

## Run

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```
