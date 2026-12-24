import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('prepares the message without sending anything', async ({ page }) => {
  const url = page.url();
  await page.getByLabel('Nombre').fill('Ana');
  await page.getByLabel('Personas').selectOption('4');
  await page.getByLabel('Día').fill('2099-03-07');
  await page.getByLabel('Hora').fill('21:30');
  await page.getByRole('button', { name: 'Preparar mensaje de reserva' }).click();

  await expect(page.getByRole('status')).toHaveText(
    'Hola, soy Ana. Quiero una mesa para 4 el 7/3/2099 a las 21:30. (Demostración: no se envió nada.)',
  );
  expect(page.url()).toBe(url);
});

test('asks for a name and rejects days in the past', async ({ page }) => {
  const name = page.getByLabel('Nombre');
  const day = page.getByLabel('Día');
  await name.fill('   ');
  await day.fill('2020-01-01');
  await page.getByRole('button', { name: 'Preparar mensaje de reserva' }).click();

  await expect(name).toHaveJSProperty('validity.valid', false);
  await expect(day).toHaveJSProperty('validity.rangeUnderflow', true);
  await expect(page.getByRole('status')).toBeEmpty();
});
