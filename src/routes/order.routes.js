import { Router } from 'express';
import * as orders from '../controllers/order.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { requirePermission } from '../middleware/permission.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { idParam } from '../validators/common.validators.js';
import { createOrderSchema, updateStatusSchema } from '../validators/order.validators.js';

const router = Router();

router.use(authenticate); // every order route needs a logged-in user

router.post('/', requirePermission('order:create'), validate({ body: createOrderSchema }), orders.create);
router.get('/me', requirePermission('order:read:own'), orders.listMine);
router.get('/', requirePermission('order:read:all'), orders.listAll);
router.get('/:id', validate({ params: idParam }), orders.getOne);
router.patch(
  '/:id/status',
  requirePermission('order:update:status'),
  validate({ params: idParam, body: updateStatusSchema }),
  orders.updateStatus,
);

export default router;
