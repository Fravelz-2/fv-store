import Image from "next/image";

import { cn } from "@/lib/cn";
import { STORE_FV_LOGO_ALT, STORE_FV_LOGO_MARK } from "@/lib/brand/logo-asset";

type StoreLogoMarkProps = {
  size?: number;
  className?: string;
  decorative?: boolean;
};

export function StoreLogoMark({
  size = 40,
  className,
  decorative = false,
}: StoreLogoMarkProps) {
  return (
    <Image
      src={STORE_FV_LOGO_MARK}
      alt={decorative ? "" : STORE_FV_LOGO_ALT}
      width={size}
      height={size}
      aria-hidden={decorative ? true : undefined}
      className={cn("shrink-0 rounded-md", className)}
      style={{ height: size, width: size }}
      priority
    />
  );
}
