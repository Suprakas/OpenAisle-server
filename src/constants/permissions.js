// Same map as the frontend's features/auth/permissions.js.
// Routes check permissions ("can this role do X?"), never role names directly.
export const ROLES = ['user', 'admin'];

export const PERMISSIONS = {
  guest: ['product:read'],
  user: ['product:read', 'order:create', 'order:read:own', 'profile:update:own'],
  admin: [
    'product:read',
    'product:create',
    'product:update',
    'product:delete',
    'order:create',
    'order:read:own',
    'order:read:all',
    'order:update:status',
    'profile:update:own',
    'user:read',
    'user:update',
  ],
};

export const hasPermission = (role, action) => (PERMISSIONS[role ?? 'guest'] ?? []).includes(action);
