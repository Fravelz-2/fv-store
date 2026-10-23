import { cn } from "@/lib/cn";

export function SkipToMain() {
  return (
    <a
      href="#main-content"
      className={cn(
        "sr-only rounded-lg text-sm font-semibold outline-none",
        "focus-visible:not-sr-only focus-visible:absolute focus-visible:top-3 focus-visible:left-3 focus-visible:z-[100]",
        "focus-visible:px-4 focus-visible:py-2.5",
        "focus-visible:bg-fv-focus-ring focus-visible:text-fv-focus-contrast",
        "focus-visible:ring-fv-focus-offset focus-visible:ring-offset-fv-focus-ring focus-visible:ring-2 focus-visible:ring-offset-2",
      )}
    >
      Saltar al contenido
    </a>
  );
}
