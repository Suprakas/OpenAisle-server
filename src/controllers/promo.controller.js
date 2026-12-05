import { calculateTotals } from '../services/pricing.js';

// Lets the cart preview a code. The order endpoint checks it again when the order is placed.
export const check = async (req, res) => {
  const { code, subtotal } = req.valid.body;
  const totals = calculateTotals([{ price: subtotal, qty: 1 }], code);
  res.json({ code: totals.promoCode, discount: totals.discount });
};
