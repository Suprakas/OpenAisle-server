import * as userService from '../services/user.service.js';

export const updateMe = async (req, res) => {
  res.json({ user: await userService.updateProfile(req.user.id, req.valid.body) });
};

export const updateMyPreferences = async (req, res) => {
  res.json({ user: await userService.updatePreferences(req.user.id, req.valid.body) });
};

export const list = async (req, res) => {
  res.json(await userService.listUsers());
};

export const updateRole = async (req, res) => {
  res.json({ user: await userService.updateRole(req.valid.params.id, req.valid.body.role, req.user.id) });
};
