import * as React from "react";

import { cn } from "@/lib/cn";
import { focusInput } from "@/lib/focus-ring";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "border-fv-border bg-fv-bg flex h-10 w-full rounded-lg border px-3 py-2",
        "text-fv-text placeholder:text-fv-text-muted text-sm",
        focusInput,
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
