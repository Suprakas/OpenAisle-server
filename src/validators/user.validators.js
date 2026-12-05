import { z } from 'zod';
import { ROLES } from '../constants/permissions.js';
import { addressSchema } from './order.validators.js';

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(60).optional(),
  addresses: z.array(addressSchema).max(5, 'You can save up to 5 addresses').optional(),
});

export const updatePreferencesSchema = z.object({
  highContrast: z.boolean().optional(),
  textSize: z.enum(['md', 'lg', 'xl']).optional(),
  reduceMotion: z.boolean().optional(),
});

export const updateRoleSchema = z.object({
  role: z.enum(ROLES),
});
