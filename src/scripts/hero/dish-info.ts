import type { Dish } from '../../data/dishes';
import { dishTheme } from '../lib/dish-theme';
import { queryRequired } from '../lib/dom';
import { formatPosition, formatPrice } from '../lib/format';
import { applyStyles } from '../lib/styles';
import { createVariantSlot } from '../lib/variant-slot';

/** Texts, ingredient list and colors of the dish on stage. */
export function createDishInfo(root: HTMLElement) {
  const field = (name: string) => queryRequired(root, `[data-dish-${name}]`, HTMLElement);
  const position = field('position');
  const name = field('name');
  const description = field('description');
  const price = field('price');
  const ingredients = createVariantSlot(root, 'ingredient-list');

  return {
    show(dish: Dish, index: number) {
      // On the document and not on the hero, because the fixed header uses the colors too.
      applyStyles(document.documentElement, dishTheme(dish));
      position.textContent = formatPosition(index);
      name.textContent = dish.name;
      description.textContent = dish.description;
      price.textContent = formatPrice(dish.price);
      ingredients.show(index);
    },
  };
}
