import { describe, expect, test } from 'vitest';
import {
  createDrips,
  pseudoRandom,
  sauceHighlights,
  sauceOutline,
  type PourFrame,
} from './sauce-geometry';

const frameAt = (progress: number): PourFrame => ({
  progress,
  width: 1000,
  height: 700,
  drips: createDrips(10),
});

const lowestEdge = (path: string) => Number(/^M0 -9L0 (-?[\d.]+)/.exec(path)?.[1]);

test('noise is repeatable and stays between 0 and 1', () => {
  for (let seed = 0; seed < 100; seed += 1) {
    const value = pseudoRandom(seed);
    expect(value).toBe(pseudoRandom(seed));
    expect(value).toBeGreaterThanOrEqual(0);
    expect(value).toBeLessThan(1);
  }
});

test('drips are spread from left to right without leaving the screen', () => {
  const positions = createDrips(19).map((drip) => drip.position);
  expect(positions).toEqual([...positions].sort((first, second) => first - second));
  expect(Math.min(...positions)).toBeGreaterThan(0);
  expect(Math.max(...positions)).toBeLessThan(1);
});

describe('sauceOutline', () => {
  test('starts above the hero and ends below it', () => {
    expect(lowestEdge(sauceOutline(frameAt(0)))).toBeLessThan(0);
    expect(lowestEdge(sauceOutline(frameAt(1)))).toBeGreaterThan(700);
  });

  test.each([0, 0.25, 0.5, 0.75, 1])('is a valid closed path at %f', (progress) => {
    const path = sauceOutline(frameAt(progress));
    expect(path).not.toContain('NaN');
    expect(path.endsWith('Z')).toBe(true);
    expect(path.match(/A/g)).toHaveLength(10);
  });
});

describe('sauceHighlights', () => {
  test('there are none before the drips grow', () => {
    expect(sauceHighlights(frameAt(0)).every((highlight) => highlight === null)).toBe(true);
  });

  test('long drips shine halfway through the pour', () => {
    const visible = sauceHighlights(frameAt(0.5)).filter((highlight) => highlight !== null);
    expect(visible.length).toBeGreaterThan(5);
  });
});
