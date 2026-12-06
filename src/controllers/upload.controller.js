import { saveProductImage } from '../services/storage.service.js';

export const productImage = async (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  res.status(201).json(await saveProductImage(req.file, baseUrl));
};
