export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) {
    return fromEnv.replace(/\/$/, "");
  }

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) {
    return `https://${vercelProduction}`.replace(/\/$/, "");
  }

  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) {
    return `https://${vercelUrl}`.replace(/\/$/, "");
  }

  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }

  return "https://fv-store-phi.vercel.app";
}

export const SITE_NAME = "Store FV";

export const SITE_TAGLINE = "Camiseta Colombia Italia 90";

export const SITE_DESCRIPTION =
  "Camiseta retro Colombia Italia 90. Pedidos por WhatsApp y envío nacional.";
