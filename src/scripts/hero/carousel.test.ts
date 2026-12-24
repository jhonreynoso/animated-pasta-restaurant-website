import { describe, expect, test } from 'vitest';
import { shortestStep, wrapIndex } from './carousel';

describe('wrapIndex', () => {
  test.each([
    [0, 0],
    [5, 0],
    [-1, 4],
    [7, 2],
  ])('%i becomes %i in a list of five', (index, expected) => {
    expect(wrapIndex(index, 5)).toBe(expected);
  });
});

describe('shortestStep', () => {
  test.each([
    { from: 0, to: 1, expected: 1 },
    { from: 0, to: 4, expected: -1 },
    { from: 4, to: 0, expected: 1 },
    { from: 3, to: 1, expected: -2 },
  ])('goes from $from to $to in $expected', ({ from, to, expected }) => {
    expect(shortestStep(from, to, 5)).toBe(expected);
  });
});
