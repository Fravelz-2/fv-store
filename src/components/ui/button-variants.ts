import { cva, type VariantProps } from "class-variance-authority";

import { focusRing } from "@/lib/focus-ring";

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2",
    "rounded-lg text-sm font-semibold whitespace-nowrap transition-colors",
    focusRing,
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  ].join(" "),
  {
    variants: {
      variant: {
        default:
          "bg-fv-accent text-primary-foreground hover:bg-fv-accent-hover",
        secondary:
          "border border-fv-border bg-fv-surface text-fv-text hover:border-fv-accent/40",
        ghost: "text-fv-text-muted hover:bg-fv-surface hover:text-fv-text",
        destructive: "bg-fv-negative text-white hover:bg-fv-negative/90",
        outline:
          "border border-fv-border bg-transparent text-fv-text hover:border-fv-accent/40",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-11 rounded-lg px-6",
        icon: "size-11",
        block: "h-11 w-full px-6 whitespace-normal",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
