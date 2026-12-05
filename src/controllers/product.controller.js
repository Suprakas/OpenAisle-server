import * as productService from '../services/product.service.js';

export const list = async (req, res) => {
  res.json(await productService.listProducts(req.valid.query));
};

export const facets = async (req, res) => {
  res.json(await productService.getFacets());
};

export const getOne = async (req, res) => {
  res.json(await productService.getProduct(req.valid.params.id));
};

export const create = async (req, res) => {
  res.status(201).json(await productService.createProduct(req.valid.body));
};

export const update = async (req, res) => {
  res.json(await productService.updateProduct(req.valid.params.id, req.valid.body));
};

export const remove = async (req, res) => {
  await productService.deleteProduct(req.valid.params.id);
  res.status(204).end();
};
