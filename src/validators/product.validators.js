import { z } from 'zod';
import { CATEGORIES } from '../constants/catalog.js';
import { csv } from './common.validators.js';

export const SORT_OPTIONS = ['popular', 'price_asc', 'price_desc', 'newest', 'rating'];

export const listProductsQuery = z.object({
  q: z.string().trim().max(80).optional(),
  category: csv,
  brand: csv,
  minRating: z.coerce.number().min(0).max(5).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  inStock: z.enum(['true', 'false']).optional(),
  sort: z.enum(SORT_OPTIONS).default('popular'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(48).default(12),
});

const productFields = {
  title: z.string().trim().min(2, 'Enter a title').max(120),
  brand: z.string().trim().min(1, 'Enter a brand').max(60),
  category: z.enum(CATEGORIES, { message: 'Choose a category' }),
  description: z.string().trim().max(2000).default(''),
  price: z.coerce.number().min(1, 'Price must be at least ₹1'),
  mrp: z.coerce.number().min(0).optional(),
  stock: z.coerce.number().int().min(0, 'Stock cannot be negative'),
  image: z.union([z.literal(''), z.string().trim().url('Enter a valid image URL')]).default(''),
  alt: z.string().trim().max(160).default(''),
  features: z.array(z.string().trim().max(120)).max(8).default([]),
};

export const createProductSchema = z
  .object(productFields)
  .refine((p) => !p.image || p.alt.length > 0, {
    path: ['alt'],
    message: 'Alt text is required when there is an image',
  });

export const updateProductSchema = z.object(productFields).partial();
