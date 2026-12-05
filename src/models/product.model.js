import mongoose from 'mongoose';
import { CATEGORIES } from '../constants/catalog.js';

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    brand: { type: String, required: true, trim: true },
    category: { type: String, required: true, enum: CATEGORIES },
    description: { type: String, default: '', maxlength: 2000 },
    price: { type: Number, required: true, min: 0 },
    // Original price, shown struck through when higher than price
    mrp: { type: Number, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    numReviews: { type: Number, min: 0, default: 0 },
    image: { type: String, default: '' },
    alt: { type: String, default: '' },
    features: { type: [String], default: [] },
  },
  { timestamps: true },
);

// Indexes for the filters the Shop page uses most
productSchema.index({ category: 1, price: 1 });
productSchema.index({ rating: -1 });

export const Product = mongoose.model('Product', productSchema);
