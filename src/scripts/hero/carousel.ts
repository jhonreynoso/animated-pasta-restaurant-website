/** Brings any index, also negative ones, into the range of the list. */
export function wrapIndex(index: number, count: number): number {
  return ((index % count) + count) % count;
}

/** Signed number of positions between two items of a ring, taking the shorter way round. */
export function shortestStep(from: number, to: number, count: number): number {
  const step = to - from;
  if (step > count / 2) return step - count;
  if (step < -count / 2) return step + count;
  return step;
}
