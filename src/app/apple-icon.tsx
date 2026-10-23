import { renderLogoMarkOg } from "@/lib/brand/logo-mark-og-render";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return renderLogoMarkOg(180);
}
