export function getDiscountPercent(
  price: number,
  compareAtPrice?: number,
): number | null {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function getLineSavings(
  price: number,
  compareAtPrice: number | undefined,
  quantity: number,
): number {
  if (!compareAtPrice || compareAtPrice <= price || quantity <= 0) return 0;
  return (compareAtPrice - price) * quantity;
}
