/** Returns the quantities with one of them changed; it never goes below zero. */
export function changeQuantity(
  quantities: readonly number[],
  index: number,
  delta: number,
): number[] {
  return quantities.map((quantity, position) =>
    position === index ? Math.max(0, quantity + delta) : quantity,
  );
}

/** Both lists follow the order of the dishes. */
export function orderTotal(quantities: readonly number[], prices: readonly number[]): number {
  return prices.reduce((total, price, i) => total + price * (quantities[i] ?? 0), 0);
}
