import { describe, expect, it } from 'vitest';
import { formatTotal } from './total.js';

describe('formatTotal', () => {
  it('formats a known sku', () => {
    expect(formatTotal('SKU-1', 2)).toBe('19.98 USD');
  });

  it('returns a zero total for an unknown sku (no throw)', () => {
    expect(() => formatTotal('SKU-MISSING', 3)).not.toThrow();
    expect(formatTotal('SKU-MISSING', 3)).toBe('0.00 USD');
  });
});
