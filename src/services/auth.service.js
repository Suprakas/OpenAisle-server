import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/user.model.js';
import { AppError } from '../utils/AppError.js';

const SALT_ROUNDS = 10;

export const signToken = (user) =>
  jwt.sign({ sub: String(user._id), role: user.role, name: user.name }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });

export async function register({ name, email, password }) {
  const exists = await User.exists({ email });
  if (exists) throw new AppError(409, 'An account with this email already exists');

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  // role is never taken from the request: everyone who signs up is a normal user
  const user = await User.create({ name, email, passwordHash, role: 'user' });
  return { user: user.toPublic(), token: signToken(user) };
}

export async function login({ email, password }) {
  const user = await User.findOne({ email }).select('+passwordHash');
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  // Same message for "no such user" and "wrong password", so emails can't be probed
  if (!ok) throw new AppError(401, 'Email or password is incorrect');

  return { user: user.toPublic(), token: signToken(user) };
}

export async function getMe(userId) {
  const user = await User.findById(userId);
  if (!user) throw new AppError(401, 'Your account no longer exists');
  return user.toPublic();
}
