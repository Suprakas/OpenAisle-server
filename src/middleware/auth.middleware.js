import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

const readToken = (req) => {
  const header = req.headers.authorization || '';
  return header.startsWith('Bearer ') ? header.slice(7) : null;
};

// Requires a valid token. Sets req.user = { id, role, name }.
export const authenticate = (req, res, next) => {
  const token = readToken(req);
  if (!token) throw new AppError(401, 'Please log in to continue');

  try {
    const payload = jwt.verify(token, env.jwtSecret);
    req.user = { id: payload.sub, role: payload.role, name: payload.name };
    next();
  } catch {
    throw new AppError(401, 'Your session has expired. Please log in again');
  }
};
