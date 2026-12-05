import mongoose from 'mongoose';
import { ROLES } from '../constants/permissions.js';

const addressSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    line1: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    pincode: { type: String, required: true, trim: true },
  },
  { _id: true },
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // select: false → the hash is never returned unless a query asks for it
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, default: 'user' },
    addresses: { type: [addressSchema], default: [] },
    preferences: {
      highContrast: { type: Boolean, default: false },
      textSize: { type: String, enum: ['md', 'lg', 'xl'], default: 'md' },
      reduceMotion: { type: Boolean, default: false },
    },
  },
  { timestamps: true },
);

userSchema.methods.toPublic = function toPublic() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    role: this.role,
    addresses: this.addresses,
    preferences: this.preferences,
    createdAt: this.createdAt,
  };
};

export const User = mongoose.model('User', userSchema);
