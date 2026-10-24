<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<h1 align="center">FV Store</h1>

<p align="center">
  <img src="assets/readme-hero.jpg" alt="Black, paper, yellow, and blue banner of the store window" width="100%">
</p>

<p align="center">A store window. Checkout does not charge. It is a UI demo.</p>

A Next.js store template, with CI, at [fv-store.vercel.app](https://fv-store.vercel.app). You can walk the UI. Payment does not run.

<p align="center">
  <a href="https://github.com/FraVelz/fv-store/actions/workflows/ci.yml"><img src="https://github.com/FraVelz/fv-store/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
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

## ✨ Features

- Catalog and an on-screen checkout flow.
- CI in `ci.yml`.
- It does not charge. It has no test script and no license.

> [!NOTE]
> Checkout ends in the interface. There is no real charge behind the button.

## 🛠️ Tech stack

- **Next.js and React** — the store window.
- **pnpm** — `pnpm dev` and `pnpm build`.

## 🚀 Quick start

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

> [!IMPORTANT]
> There is no `pnpm test` in the scripts. CI exists and does not replace a test suite.

## 📖 Usage

Walk the catalog and cart with `pnpm dev` or on the published site.

> [!TIP]
> If you show it, say it is a UI demo. The pay button does not charge.

## 🤝 Contributing

> [!CAUTION]
> Do not present it as a store that sells. It is a template with checkout only halfway.

Repository by [FraVelz](https://github.com/FraVelz).

> [!WARNING]
> Do not commit `.env.local`.

## 📄 License

This repository does not include a license file.
