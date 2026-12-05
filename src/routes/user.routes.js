import { Router } from 'express';
import * as users from '../controllers/user.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { requirePermission } from '../middleware/permission.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { idParam } from '../validators/common.validators.js';
import {
  updatePreferencesSchema,
  updateProfileSchema,
  updateRoleSchema,
} from '../validators/user.validators.js';

const router = Router();

router.use(authenticate);

router.patch('/me', requirePermission('profile:update:own'), validate({ body: updateProfileSchema }), users.updateMe);
router.patch(
  '/me/preferences',
  requirePermission('profile:update:own'),
  validate({ body: updatePreferencesSchema }),
  users.updateMyPreferences,
);
router.get('/', requirePermission('user:read'), users.list);
router.patch(
  '/:id/role',
  requirePermission('user:update'),
  validate({ params: idParam, body: updateRoleSchema }),
  users.updateRole,
);

export default router;
