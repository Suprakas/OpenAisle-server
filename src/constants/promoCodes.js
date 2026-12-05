// Promo codes live on the server so nobody can invent a discount in the browser.
export const PROMO_CODES = {
  OPEN10: { percent: 10, minSubtotal: 0, description: '10% off your order' },
  AISLE20: { percent: 20, minSubtotal: 10000, description: '20% off orders above ₹10,000' },
};
