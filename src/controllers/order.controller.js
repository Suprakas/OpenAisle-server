import * as orderService from '../services/order.service.js';

export const create = async (req, res) => {
  res.status(201).json(await orderService.createOrder(req.user.id, req.valid.body));
};

export const listMine = async (req, res) => {
  res.json(await orderService.listMyOrders(req.user.id));
};

export const getOne = async (req, res) => {
  res.json(await orderService.getOrder(req.valid.params.id, req.user));
};

export const listAll = async (req, res) => {
  res.json(await orderService.listAllOrders());
};

export const updateStatus = async (req, res) => {
  res.json(await orderService.updateOrderStatus(req.valid.params.id, req.valid.body.status));
};
