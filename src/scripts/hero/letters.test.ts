import { expect, test } from 'vitest';
import { letterCount, splitLetters } from './letters';

test('splits accented words letter by letter', () => {
  expect(splitLetters('Ñoqui')).toEqual(['Ñ', 'o', 'q', 'u', 'i']);
});

test('very short words are sized as if they had four letters', () => {
  expect(letterCount('Ají')).toBe(4);
  expect(letterCount('Pomodoro')).toBe(8);
});
