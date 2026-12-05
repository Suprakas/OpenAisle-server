import { describe, expect, it } from 'vitest';
import { hasPermission } from '../src/constants/permissions.js';
import { buildProductFilter } from '../src/services/product.service.js';

describe('hasPermission', () => {
  it('only admins can write products', () => {
    expect(hasPermission('admin', 'product:create')).toBe(true);
    expect(hasPermission('user', 'product:create')).toBe(false);
    expect(hasPermission(undefined, 'product:create')).toBe(false);
    expect(hasPermission(undefined, 'product:read')).toBe(true);
  });
});

describe('buildProductFilter', () => {
  it('escapes regex characters in the search text', () => {
    const filter = buildProductFilter({ q: 'pro (2)' });
    expect(filter.$or[0].title.source).toBe('pro \\(2\\)');
  });

  it('combines category, price, rating and stock filters', () => {
    expect(
      buildProductFilter({ category: ['Speakers'], brand: [], maxPrice: 5000, minRating: 4, inStock: 'true' }),
    ).toEqual({
      category: { $in: ['Speakers'] },
      price: { $lte: 5000 },
      rating: { $gte: 4 },
      stock: { $gt: 0 },
    });
  });
});
