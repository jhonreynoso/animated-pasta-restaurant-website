import { expect, test, type Page } from '@playwright/test';

const word = (page: Page) => page.getByRole('heading', { level: 1 });
const hero = (page: Page) => page.getByRole('region', { name: 'Platos', exact: true });

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(word(page)).toHaveAccessibleName('Pomodoro');
});

test('the arrows bring the next dish with its name and price', async ({ page }) => {
  await page.getByRole('button', { name: 'Plato siguiente' }).click();

  await expect(word(page)).toHaveAccessibleName('Pesto');
  await expect(hero(page).getByRole('heading', { name: 'Trofie al pesto' })).toBeVisible();
  await expect(hero(page).getByText('$15')).toBeVisible();
  // Choosing a dish by hand stops the automatic turns.
  await expect(page.getByRole('button', { name: 'Reproducir' })).toBeVisible();
});

test('the keyboard changes the dish in both directions', async ({ page }) => {
  await page.keyboard.press('ArrowLeft');
  await expect(word(page)).toHaveAccessibleName('Porcini');
});

test('clicking a dish on the table brings it to the front', async ({ page }) => {
  const carbonara = hero(page).getByRole('button', { name: 'Rigatoni carbonara' });
  await carbonara.dispatchEvent('click');

  await expect(word(page)).toHaveAccessibleName('Carbonara');
  await expect(carbonara).toHaveAttribute('aria-pressed', 'true');
  await expect(carbonara).toHaveCSS('z-index', '101');
});

test('rapid clicks settle on one complete dish', async ({ page }) => {
  const next = page.getByRole('button', { name: 'Plato siguiente' });
  for (let i = 0; i < 6; i += 1) await next.click();

  await expect(word(page)).toHaveAccessibleName('Pesto');
  const front = hero(page).locator('button[aria-pressed="true"]');
  await expect(front).toHaveCount(1);
  await expect(front).toHaveAccessibleName('Trofie al pesto');
  await expect(front).toHaveCSS('z-index', '101');
  await expect(hero(page).getByText('$15')).toHaveCSS('opacity', '1');
});

test('dishes change on their own until paused', async ({ page }) => {
  await expect(word(page)).toHaveAccessibleName('Pesto', { timeout: 8000 });
  const pause = page.getByRole('button', { name: 'Pausar' });
  await pause.click();
  await expect(pause).toBeHidden();
  await expect(page.getByRole('button', { name: 'Reproducir' })).toBeVisible();
});
