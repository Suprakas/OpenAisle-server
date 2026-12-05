import { describe, expect, it } from 'vitest';
import { calculateTotals } from '../src/services/pricing.js';

describe('calculateTotals', () => {
  it('adds delivery fee below the free-delivery threshold', () => {
    expect(calculateTotals([{ price: 499, qty: 1 }])).toEqual({
      itemsTotal: 499, discount: 0, deliveryFee: 99, total: 598, promoCode: null,
    });
  });

  it('gives free delivery from ₹999 and applies a percentage promo', () => {
    const totals = calculateTotals([{ price: 7999, qty: 1 }, { price: 3499, qty: 2 }], 'open10');
    expect(totals.itemsTotal).toBe(14997);
    expect(totals.discount).toBe(1500);
    expect(totals.deliveryFee).toBe(0);
    expect(totals.total).toBe(13497);
    expect(totals.promoCode).toBe('OPEN10');
  });

  it('rejects unknown codes and codes below their minimum subtotal', () => {
    expect(() => calculateTotals([{ price: 1000, qty: 1 }], 'FREEMONEY')).toThrow('not valid');
    expect(() => calculateTotals([{ price: 1000, qty: 1 }], 'AISLE20')).toThrow('at least');
  });
});
