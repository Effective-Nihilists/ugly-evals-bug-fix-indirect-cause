import data from './prices.json' with { type: 'json' };

export interface Price {
  priceCents: number;
  currency: string;
}

export interface Totals {
  subtotalCents: number;
  currency: string;
}

const PRICES = data as Record<string, Price>;

export function loadPrices(sku: string, qty: number): Totals {
  const p = PRICES[sku];
  return {
    subtotalCents: (p?.priceCents ?? 0) * qty,
    currency: (p?.currency ?? 'USD') as string,
  };
}
