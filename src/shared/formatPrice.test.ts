import { describe, expect, it } from 'vitest';
import { formatPrice, toCents } from './formatPrice';

describe('formatPrice', () => {
  it('formats cents as euros in Italian', () => {
    expect(formatPrice(1250).replace(/\s/g, ' ')).toBe('12,50 €');
    expect(formatPrice(0).replace(/\s/g, ' ')).toBe('0,00 €');
  });
});

describe('toCents', () => {
  it('converts euro input to integer cents', () => {
    expect(toCents(12.5)).toBe(1250);
    expect(toCents(0.1)).toBe(10);
    expect(toCents(3.33)).toBe(333);
    expect(toCents(0)).toBe(0);
  });
});
