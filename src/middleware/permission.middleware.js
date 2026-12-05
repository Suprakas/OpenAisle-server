import { hasPermission } from '../constants/permissions.js';
import { AppError } from '../utils/AppError.js';

// Usage: router.post('/', authenticate, requirePermission('product:create'), handler)
export const requirePermission = (action) => (req, res, next) => {
  if (!hasPermission(req.user?.role, action)) {
    throw new AppError(403, 'You do not have permission to do this');
  }
  next();
};
