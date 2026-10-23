import { renderLogoMarkOg } from "@/lib/brand/logo-mark-og-render";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return renderLogoMarkOg(32);
}
