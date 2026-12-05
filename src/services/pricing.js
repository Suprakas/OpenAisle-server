import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from '../constants/catalog.js';
import { PROMO_CODES } from '../constants/promoCodes.js';
import { AppError } from '../utils/AppError.js';

// Pure functions: no database, easy to unit test.

export function findPromo(code, itemsTotal) {
  if (!code) return null;
  const promo = PROMO_CODES[code.toUpperCase()];
  if (!promo) throw new AppError(400, 'This promo code is not valid');
  if (itemsTotal < promo.minSubtotal) {
    throw new AppError(400, `This code needs a subtotal of at least ₹${promo.minSubtotal.toLocaleString('en-IN')}`);
  }
  return { code: code.toUpperCase(), ...promo };
}

// lines: [{ price, qty }]
export function calculateTotals(lines, promoCode) {
  const itemsTotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const promo = findPromo(promoCode, itemsTotal);
  const discount = promo ? Math.round((itemsTotal * promo.percent) / 100) : 0;
  const deliveryFee = itemsTotal >= FREE_DELIVERY_THRESHOLD || itemsTotal === 0 ? 0 : DELIVERY_FEE;

  return {
    itemsTotal,
    discount,
    deliveryFee,
    total: itemsTotal - discount + deliveryFee,
    promoCode: promo?.code ?? null,
  };
}
