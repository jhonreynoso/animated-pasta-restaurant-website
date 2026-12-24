import { expect, test } from 'vitest';
import { changeQuantity, orderTotal } from './order';

test('changes only the chosen dish and leaves the original untouched', () => {
  const quantities = [1, 0, 2];
  expect(changeQuantity(quantities, 2, 1)).toEqual([1, 0, 3]);
  expect(quantities).toEqual([1, 0, 2]);
});

test('quantities never go below zero', () => {
  expect(changeQuantity([0, 1], 0, -1)).toEqual([0, 1]);
});

test('the total multiplies each quantity by its price', () => {
  expect(orderTotal([1, 0, 2], [14, 15, 16])).toBe(46);
  expect(orderTotal([0, 0, 0], [14, 15, 16])).toBe(0);
});
