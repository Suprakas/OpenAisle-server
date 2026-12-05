import { Order } from '../models/order.model.js';
import { Product } from '../models/product.model.js';
import { AppError } from '../utils/AppError.js';
import { hasPermission } from '../constants/permissions.js';
import { calculateTotals } from './pricing.js';

const makeOrderNumber = () =>
  `OA-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 900 + 100)}`;

// Reserve stock one product at a time. The `stock: { $gte: qty }` condition makes each
// update atomic, so two people can't both buy the last unit. If any product fails,
// the ones already reserved are put back.
async function reserveStock(lines) {
  const reserved = [];
  for (const line of lines) {
    const updated = await Product.findOneAndUpdate(
      { _id: line.product, stock: { $gte: line.qty } },
      { $inc: { stock: -line.qty } },
    );
    if (!updated) {
      await Promise.all(
        reserved.map((r) => Product.updateOne({ _id: r.product }, { $inc: { stock: r.qty } })),
      );
      throw new AppError(409, `Sorry, "${line.title}" doesn't have enough stock left`);
    }
    reserved.push(line);
  }
}

export async function createOrder(userId, { items, shippingAddress, paymentMethod, promoCode, note }) {
  const ids = items.map((i) => i.productId);
  const products = await Product.find({ _id: { $in: ids } }).lean();
  const byId = new Map(products.map((p) => [String(p._id), p]));

  // Build the order from DATABASE prices, never from anything the client sent
  const lines = items.map(({ productId, qty }) => {
    const product = byId.get(productId);
    if (!product) throw new AppError(400, 'A product in your cart is no longer available');
    return { product: product._id, title: product.title, image: product.image, price: product.price, qty };
  });

  const totals = calculateTotals(lines, promoCode);
  await reserveStock(lines);

  return Order.create({
    orderNumber: makeOrderNumber(),
    user: userId,
    items: lines,
    shippingAddress,
    paymentMethod,
    note: note ?? '',
    ...totals,
  });
}

export const listMyOrders = (userId) => Order.find({ user: userId }).sort({ createdAt: -1 }).lean();

export async function getOrder(id, requester) {
  const order = await Order.findById(id).lean();
  if (!order) throw new AppError(404, 'Order not found');

  const isOwner = String(order.user) === requester.id;
  if (!isOwner && !hasPermission(requester.role, 'order:read:all')) {
    // 404 rather than 403, so other people's order ids are not confirmed to exist
    throw new AppError(404, 'Order not found');
  }
  return order;
}

export const listAllOrders = () =>
  Order.find().sort({ createdAt: -1 }).populate('user', 'name email').lean();

export async function updateOrderStatus(id, status) {
  const order = await Order.findByIdAndUpdate(id, { status }, { returnDocument: 'after', runValidators: true });
  if (!order) throw new AppError(404, 'Order not found');
  return order;
}
