<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<h1 align="center">FV Store</h1>

<p align="center">
  <img src="assets/readme-hero.jpg" alt="Banner negro y blanco de la vitrina" width="100%">
</p>

<p align="center">Vitrina de tienda. El checkout no cobra. Es una demo de UI.</p>

Plantilla de tienda en Next.js, con CI, en [fv-store-phi.vercel.app](https://fv-store-phi.vercel.app). Se puede recorrer la UI. El pago no se ejecuta.

<p align="center">
  <a href="https://github.com/FraVelz/fv-store/actions/workflows/ci.yml"><img src="https://github.com/FraVelz/fv-store/actions/workflows/ci.yml/badge.svg" alt="Estado de CI"></a>
</p>

<p align="center">
  <a href="https://skillicons.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,pnpm,githubactions&theme=dark&perline=6">
      <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,pnpm,githubactions&theme=light&perline=6">
      <img alt="Next.js, React, TypeScript, Tailwind, pnpm, GitHub Actions" src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,pnpm,githubactions&perline=6">
    </picture>
  </a>
</p>

## Características

- Catálogo y flujo de checkout en pantalla.
- CI en `ci.yml`.
- Checkout de demostración sin cobro. El proyecto no tiene licencia.

> [!NOTE]
> El checkout termina en la interfaz. No hay un cobro real detrás del botón.

## Tecnologías

- **Next.js y React** — la vitrina.
- **pnpm** — `pnpm dev` y `pnpm build`.

## Inicio rápido

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

> [!IMPORTANT]
> Ejecuta `pnpm test` para comprobar la autorización y los totales de pedidos con Firestore simulado.

## Uso

Recorre catálogo y carrito en `pnpm dev` o en el sitio publicado.

> [!TIP]
> Si la enseñas, di que es una demo de UI. El botón de pago no cobra.

## Contribuir

> [!CAUTION]
> No la presentes como tienda que vende. Es una plantilla con el checkout a medias.

Repositorio de [FraVelz](https://github.com/FraVelz).

> [!WARNING]
> No subas `.env.local`.

## Licencia

Este repositorio no incluye un archivo de licencia.
