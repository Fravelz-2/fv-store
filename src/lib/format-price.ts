const priceFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

const spokenPriceFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  currencyDisplay: "name",
  maximumFractionDigits: 0,
});

/** Store prices are COP-only; keep a single hoisted formatter for performance. */
export function formatPrice(amount: number, currency = "COP"): string {
  if (currency !== "COP") {
    throw new Error(`Unsupported currency: ${currency}`);
  }
  return priceFormatter.format(amount);
}

/** Screen-reader friendly COP amount (e.g. "65.000 pesos colombianos"). */
export function formatPriceSpoken(amount: number, currency = "COP"): string {
  if (currency !== "COP") {
    throw new Error(`Unsupported currency: ${currency}`);
  }
  return spokenPriceFormatter.format(amount);
}
