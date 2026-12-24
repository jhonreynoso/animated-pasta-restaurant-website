import { describe, expect, test } from 'vitest';
import { dishPlacement, dishSpacingDeg, ingredientPlacement } from './table-geometry';

const COUNT = 5;
const everyDish = (angle: number) =>
  Array.from({ length: COUNT }, (_, index) => dishPlacement(index, COUNT, angle));

describe('dishPlacement', () => {
  test('the first dish starts centered, at the front and at its largest', () => {
    const [first, ...others] = everyDish(0);
    expect(first?.['--x']).toBeCloseTo(0);
    expect(first?.['--scale']).toBeCloseTo(1.02);
    expect(first?.['z-index']).toBe(101);
    for (const other of others) expect(other['--scale']).toBeLessThan(1);
  });

  test('turning the table by one spacing brings the next dish to the front', () => {
    const next = dishPlacement(1, COUNT, dishSpacingDeg(COUNT));
    expect(next).toEqual(dishPlacement(0, COUNT, 0));
  });

  test('a dish at the back is small and behind the rest', () => {
    const back = dishPlacement(0, COUNT, 180);
    expect(back['--scale']).toBeCloseTo(0.52);
    expect(back['z-index']).toBe(1);
  });
});

test('ingredients sit between two dishes', () => {
  const between = ingredientPlacement(0, COUNT, dishSpacingDeg(COUNT) / 2);
  expect(between['--x']).toBeCloseTo(0);
  expect(between['--scale']).toBeCloseTo(1.15);
});
