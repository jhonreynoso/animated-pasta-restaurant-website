import { expect, test } from 'vitest';
import { formatPosition, formatPrice } from './format';

test('prices carry the currency symbol', () => {
  expect(formatPrice(14)).toBe('$14');
});

test('positions are one-based and two digits wide', () => {
  expect(formatPosition(0)).toBe('01');
  expect(formatPosition(9)).toBe('10');
});
