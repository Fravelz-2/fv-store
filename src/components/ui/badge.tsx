import * as React from "react";

import { cn } from "@/lib/cn";

function Badge({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & {
  variant?: "default" | "secondary" | "outline" | "success" | "warning";
}) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        variant === "default" && "bg-fv-accent/15 text-fv-accent-text",
        variant === "secondary" && "bg-fv-surface text-fv-text-muted",
        variant === "outline" && "border-fv-border text-fv-text-muted border",
        variant === "success" && "bg-fv-positive/15 text-fv-positive",
        variant === "warning" &&
          "bg-amber-500/15 text-amber-600 dark:text-amber-400",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
