import { z } from 'zod';
import { ORDER_STATUSES, PAYMENT_METHODS } from '../constants/catalog.js';

export const addressSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter the full name'),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number'),
  line1: z.string().trim().min(5, 'Enter the street address'),
  city: z.string().trim().min(2, 'Enter the city'),
  state: z.string().trim().min(2, 'Enter the state'),
  pincode: z.string().trim().regex(/^\d{6}$/, 'PIN code must be 6 digits'),
});

export const createOrderSchema = z.object({
  // Only ids and quantities: prices always come from the database
  items: z
    .array(
      z.object({
        productId: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid product'),
        qty: z.coerce.number().int().min(1).max(10),
      }),
    )
    .min(1, 'Your cart is empty')
    .max(30),
  shippingAddress: addressSchema,
  paymentMethod: z.enum(PAYMENT_METHODS),
  promoCode: z.string().trim().toUpperCase().max(20).optional(),
  note: z.string().trim().max(300).optional(),
});

export const updateStatusSchema = z.object({
  status: z.enum(ORDER_STATUSES),
});
