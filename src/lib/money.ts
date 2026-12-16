/** Shared exact TND display for catalog, internet plans and order handoffs. */
export function formatTnd(price: number) {
  return `${Number.isInteger(price) ? price.toFixed(0) : price.toFixed(2)} TND`;
}