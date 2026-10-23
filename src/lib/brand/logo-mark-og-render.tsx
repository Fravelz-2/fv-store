import { ImageResponse } from "next/og";

import { LogoMarkOg } from "@/lib/brand/logo-mark-og";
import { getStoreFvLogoMarkDataUrl } from "@/lib/brand/logo-asset.server";

export async function renderLogoMarkOg(size: number) {
  const logoSrc = await getStoreFvLogoMarkDataUrl();
  return new ImageResponse(<LogoMarkOg size={size} logoSrc={logoSrc} />, {
    width: size,
    height: size,
  });
}
