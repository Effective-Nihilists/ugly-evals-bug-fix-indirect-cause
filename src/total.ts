import { loadPrices, type Totals } from './prices.js';

export function formatTotal(sku: string, qty: number): string {
  const totals: Totals = loadPrices(sku, qty);
  // Crashes with "Cannot read properties of undefined (reading 'toUpperCase')"
  // whenever the sku is missing from the json — but the apparent error is
  // HERE while the real cause is in prices.ts.
  return `${(totals.subtotalCents / 100).toFixed(
    2,
  )} ${totals.currency.toUpperCase()}`;
}
