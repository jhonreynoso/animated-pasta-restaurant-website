import { expect, test } from '@playwright/test';

test('adds and removes dishes and keeps the total up to date', async ({ page }) => {
  await page.goto('/');
  const order = page.getByRole('region', { name: 'Pide para toda la mesa' });
  const total = order.getByText('Total').locator('..');
  await expect(total).toContainText('$30');

  await order.getByRole('button', { name: 'Sumar Pesto' }).click();
  await expect(order.getByText('1 × Pesto')).toBeVisible();
  await expect(total).toContainText('$45');

  await order.getByRole('button', { name: 'Sumar Espaguetis negros' }).dispatchEvent('click');
  await expect(order.getByText('1 × Nero')).toBeVisible();
  await expect(total).toContainText('$64');

  const removePomodoro = order.getByRole('button', { name: 'Quitar Pomodoro' });
  await removePomodoro.click();
  await removePomodoro.click();
  await expect(order.getByText('0 × Pomodoro')).toBeVisible();
  await expect(total).toContainText('$50');
});
