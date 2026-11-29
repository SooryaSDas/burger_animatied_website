/* -------------------------------------------------------------------------- */
/*  Pricing settings: change these in ONE place                               */
/* -------------------------------------------------------------------------- */

export const CURRENCY_SYMBOL = "$"; // use "₹" if your menu prices are in rupees
export const FREE_DELIVERY_ABOVE = 40; // orders at or above this have no delivery fee
export const DELIVERY_FEE = 3.5; // fee for smaller orders

/**
 * Turns a price into a number, whether it is stored as 20.5 or as "$20.50" / "₹180".
 * Strips currency symbols, commas and spaces before parsing.
 */
export const toNumber = (price: number | string): number => {
  if (typeof price === "number") return price;
  const n = parseFloat(String(price).replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

/** 20.5 -> "$20.50" */
export const formatPrice = (n: number): string =>
  `${CURRENCY_SYMBOL}${n.toFixed(2)}`;