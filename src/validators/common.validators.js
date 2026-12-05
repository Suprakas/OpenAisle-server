import { z } from 'zod';

export const idParam = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id'),
});

// "a,b,c" → ['a','b','c']
export const csv = z
  .string()
  .optional()
  .transform((value) => (value ? value.split(',').map((v) => v.trim()).filter(Boolean) : []));
