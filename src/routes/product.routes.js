import { Router } from 'express';
import * as products from '../controllers/product.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { requirePermission } from '../middleware/permission.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { idParam } from '../validators/common.validators.js';
import {
  createProductSchema,
  listProductsQuery,
  updateProductSchema,
} from '../validators/product.validators.js';

const router = Router();

// Public: anyone can browse
router.get('/', validate({ query: listProductsQuery }), products.list);
router.get('/facets', products.facets);
router.get('/:id', validate({ params: idParam }), products.getOne);

// Admin only
router.post(
  '/',
  authenticate,
  requirePermission('product:create'),
  validate({ body: createProductSchema }),
  products.create,
);
router.put(
  '/:id',
  authenticate,
  requirePermission('product:update'),
  validate({ params: idParam, body: updateProductSchema }),
  products.update,
);
router.delete(
  '/:id',
  authenticate,
  requirePermission('product:delete'),
  validate({ params: idParam }),
  products.remove,
);

export default router;
