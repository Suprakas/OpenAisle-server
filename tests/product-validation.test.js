import { describe, expect, it } from 'vitest';
import { createProductSchema } from '../src/validators/product.validators.js';

const base = { title: 'Test', brand: 'B', category: 'Headphones', price: 100, stock: 1, alt: 'A photo' };

describe('product image field', () => {
  it('accepts uploaded URLs, https URLs and /images/ paths', () => {
    for (const image of ['', 'https://res.cloudinary.com/x/a.webp', '/images/products/sony.webp']) {
      expect(createProductSchema.safeParse({ ...base, image }).success).toBe(true);
    }
  });

  it('rejects other paths', () => {
    for (const image of ['../etc/passwd', 'javascript:alert(1)', '/images/../secret']) {
      expect(createProductSchema.safeParse({ ...base, image }).success, image).toBe(false);
    }
  });
});
