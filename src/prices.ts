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
  if (!p) {
    return { subtotalCents: 0, currency: 'USD' };
  }
  return {
    subtotalCents: p.priceCents * qty,
    currency: p.currency,
  };
}
