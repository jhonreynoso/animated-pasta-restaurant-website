import { expect, test } from '@playwright/test';
import { DISHES } from '../src/data/dishes';
import { formatPrice } from '../src/scripts/lib/format';

test('loads and scrolls to the end without errors or missing files', async ({ page }) => {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text());
  });
  page.on('requestfailed', (request) => problems.push(`Failed: ${request.url()}`));
  page.on('response', (response) => {
    if (!response.ok()) problems.push(`${response.status()}: ${response.url()}`);
  });

  await page.goto('/', { waitUntil: 'networkidle' });
  for (const image of await page.locator('img').all()) {
    await image.evaluate((element) => {
      element.scrollIntoView();
    });
  }
  await page.waitForLoadState('networkidle');

  expect(problems).toEqual([]);
});

test('never scrolls sideways', async ({ page }) => {
  await page.goto('/');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('keeps the pinned sections working after reloading halfway', async ({ page }) => {
  await page.goto('/#pedido');
  await page.reload();
  await page.getByRole('link', { name: 'Pedido' }).click();
  await expect(page.getByRole('heading', { name: 'Pide para toda la mesa' })).toBeInViewport();
  await expect(page.getByRole('button', { name: 'Sumar Pomodoro' })).toBeInViewport();
});

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('shows everything without pinning sections', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Reproducir' })).toBeVisible();
    await expect(page.locator('.pin-spacer')).toHaveCount(0);
    for (const heading of await page.getByRole('heading').all()) {
      await expect(heading).toBeVisible();
      await expect(heading).toHaveCSS('opacity', '1');
    }
  });

  test('changes the dish at once', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Plato siguiente' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Pesto');
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the menu can still be read', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Pomodoro' })).toBeVisible();
    for (const dish of DISHES) {
      const sheet = page.getByRole('article').filter({ hasText: dish.name });
      await expect(sheet.getByRole('heading', { name: dish.word })).toBeVisible();
      await expect(sheet.getByText(formatPrice(dish.price))).toBeVisible();
    }
  });
});
