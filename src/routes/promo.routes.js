import { Router } from 'express';
import { z } from 'zod';
import * as promos from '../controllers/promo.controller.js';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();

const checkSchema = z.object({
  code: z.string().trim().min(1, 'Enter a code').max(20),
  subtotal: z.coerce.number().min(0),
});

router.post('/check', validate({ body: checkSchema }), promos.check);

export default router;
