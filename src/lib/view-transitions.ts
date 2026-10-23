export function productViewTransitionName(slug: string) {
  return `product-${slug}`;
}

export const NAV_FORWARD = "nav-forward" as const;
export const NAV_BACK = "nav-back" as const;
