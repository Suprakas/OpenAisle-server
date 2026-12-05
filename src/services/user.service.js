import { User } from '../models/user.model.js';
import { AppError } from '../utils/AppError.js';

async function findUser(id) {
  const user = await User.findById(id);
  if (!user) throw new AppError(404, 'User not found');
  return user;
}

export async function updateProfile(userId, { name, addresses }) {
  const user = await findUser(userId);
  if (name !== undefined) user.name = name;
  if (addresses !== undefined) user.addresses = addresses;
  await user.save();
  return user.toPublic();
}

export async function updatePreferences(userId, prefs) {
  const user = await findUser(userId);
  Object.assign(user.preferences, prefs);
  await user.save();
  return user.toPublic();
}

export async function listUsers() {
  const users = await User.find().sort({ createdAt: -1 });
  return users.map((u) => u.toPublic());
}

export async function updateRole(targetId, role, requesterId) {
  if (targetId === requesterId) throw new AppError(400, 'You cannot change your own role');
  const user = await findUser(targetId);
  user.role = role;
  await user.save();
  return user.toPublic();
}
