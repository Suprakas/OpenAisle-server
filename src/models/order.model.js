import mongoose from 'mongoose';
import { ORDER_STATUSES, PAYMENT_METHODS } from '../constants/catalog.js';

// Items are a SNAPSHOT: if a product's price or title changes later,
// old orders still show what the customer actually paid.
const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    title: { type: String, required: true },
    image: { type: String, default: '' },
    price: { type: Number, required: true },
    qty: { type: Number, required: true, min: 1 },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    items: { type: [orderItemSchema], required: true },
    shippingAddress: {
      fullName: String,
      phone: String,
      line1: String,
      city: String,
      state: String,
      pincode: String,
    },
    paymentMethod: { type: String, enum: PAYMENT_METHODS, required: true },
    promoCode: { type: String, default: null },
    itemsTotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 0 },
    total: { type: Number, required: true },
    note: { type: String, default: '', maxlength: 300 },
    status: { type: String, enum: ORDER_STATUSES, default: 'placed' },
  },
  { timestamps: true },
);

export const Order = mongoose.model('Order', orderSchema);
