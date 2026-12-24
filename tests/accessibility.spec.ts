import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { DISHES } from '../src/data/dishes';

// Still content: contrast cannot be measured on text that is fading in.
test.use({ contextOptions: { reducedMotion: 'reduce' } });

test('axe finds no serious problems in the colors of any dish', async ({ page }) => {
  await page.goto('/');
  for (const dish of DISHES) {
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(dish.word);
    const { violations } = await new AxeBuilder({ page }).analyze();
    const serious = violations
      .filter(({ impact }) => impact === 'serious' || impact === 'critical')
      .map(({ id, nodes }) => ({ dish: dish.id, id, targets: nodes.map(({ target }) => target) }));
    expect(serious).toEqual([]);
    await page.getByRole('button', { name: 'Plato siguiente' }).click();
  }
});
