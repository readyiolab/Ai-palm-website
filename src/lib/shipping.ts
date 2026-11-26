// Single source of truth for the shipping rule used by the bag and checkout pages.
// Orders over $500 ship free; everything else pays a flat $25.

export const SHIPPING_FREE_THRESHOLD = 500;
export const FLAT_SHIPPING = 25;

export const getShipping = (subtotal: number): number =>
  subtotal > SHIPPING_FREE_THRESHOLD ? 0 : FLAT_SHIPPING;

export const getTotal = (subtotal: number): number =>
  subtotal + getShipping(subtotal);
