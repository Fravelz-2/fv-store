import { cn } from "@/lib/cn";
import { StoreLogoMark } from "@/lib/brand/store-logo-mark";
import { SITE_NAME } from "@/lib/site";

type StoreLogoProps = {
  className?: string;
  height?: number;
  showWordmark?: boolean;
};

export function StoreLogo({
  className,
  height = 40,
  showWordmark = true,
}: StoreLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <StoreLogoMark size={height} decorative={showWordmark} />
      {showWordmark ? (
        <span className="text-fv-text text-sm font-bold tracking-wide uppercase sm:text-base">
          {SITE_NAME}
        </span>
      ) : null}
    </span>
  );
}
