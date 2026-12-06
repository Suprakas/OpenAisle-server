import { Router } from 'express';
import * as uploads from '../controllers/upload.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { requirePermission } from '../middleware/permission.middleware.js';
import { imageUpload } from '../middleware/upload.middleware.js';

const router = Router();

// Only admins can upload: same permission as creating products.
// Order matters: auth and permission run BEFORE the file is read.
router.post(
  '/product-image',
  authenticate,
  requirePermission('product:create'),
  ...imageUpload('image'),
  uploads.productImage,
);

export default router;
