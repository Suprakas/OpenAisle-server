import { Product } from '../models/product.model.js';
import { AppError } from '../utils/AppError.js';
import { escapeRegex } from '../utils/escapeRegex.js';

const SORTS = {
  popular: { numReviews: -1, rating: -1 },
  rating: { rating: -1, numReviews: -1 },
  price_asc: { price: 1 },
  price_desc: { price: -1 },
  newest: { createdAt: -1 },
};

// Turns validated query params into a MongoDB filter. Exported for tests.
export function buildProductFilter({ q, category = [], brand = [], minRating, maxPrice, inStock }) {
  const filter = {};

  if (q) {
    const pattern = new RegExp(escapeRegex(q), 'i');
    filter.$or = [{ title: pattern }, { brand: pattern }, { category: pattern }];
  }
  if (category.length) filter.category = { $in: category };
  if (brand.length) filter.brand = { $in: brand };
  if (minRating !== undefined) filter.rating = { $gte: minRating };
  if (maxPrice !== undefined) filter.price = { $lte: maxPrice };
  if (inStock === 'true') filter.stock = { $gt: 0 };

  return filter;
}

export async function listProducts(query) {
  const filter = buildProductFilter(query);
  const { page, limit, sort } = query;

  // Run the page query and the count in parallel
  const [data, total] = await Promise.all([
    Product.find(filter)
      .sort({ ...SORTS[sort], _id: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ]);

  return { data, total, page, limit, pages: Math.max(1, Math.ceil(total / limit)) };
}

export async function getFacets() {
  const [brands, priceRange] = await Promise.all([
    Product.distinct('brand'),
    Product.aggregate([{ $group: { _id: null, max: { $max: '$price' } } }]),
  ]);
  return { brands: brands.sort(), maxPrice: priceRange[0]?.max ?? 0 };
}

export async function getProduct(id) {
  const product = await Product.findById(id).lean();
  if (!product) throw new AppError(404, 'Product not found');
  return product;
}

export const createProduct = (data) => Product.create(data);

export async function updateProduct(id, data) {
  const product = await Product.findByIdAndUpdate(id, data, { returnDocument: 'after', runValidators: true });
  if (!product) throw new AppError(404, 'Product not found');
  return product;
}

export async function deleteProduct(id) {
  const product = await Product.findByIdAndDelete(id);
  if (!product) throw new AppError(404, 'Product not found');
}
