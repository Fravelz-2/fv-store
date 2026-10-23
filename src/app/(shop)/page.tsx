import type { Metadata } from "next";

import { HomePage } from "@/features/home/HomePage";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Inicio",
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_NAME,
    description: SITE_TAGLINE,
  },
};

export default function Page() {
  return <HomePage />;
}
