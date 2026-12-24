import { expect, test } from 'vitest';
import { dayAfter, reservationMessage, toDateInputValue } from './reservation';

test('formats the local day for a date input', () => {
  expect(toDateInputValue(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
});

test('the day after crosses months and years', () => {
  expect(toDateInputValue(dayAfter(new Date(2026, 11, 31)))).toBe('2027-01-01');
});

test('writes the message with a readable date', () => {
  const message = reservationMessage({
    name: ' Ana ',
    partySize: '4',
    date: '2026-03-07',
    time: '20:00',
  });
  expect(message).toBe(
    'Hola, soy Ana. Quiero una mesa para 4 el 7/3/2026 a las 20:00. (Demostración: no se envió nada.)',
  );
});
