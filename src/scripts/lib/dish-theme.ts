import type { Dish } from '../../data/dishes';
import type { StyleDeclarations } from './styles';

/** Custom properties that paint anything inside the element in the colors of a dish. */
export function dishTheme({ colors }: Dish): StyleDeclarations {
  return {
    '--dish-background': colors.background,
    '--dish-text': colors.text,
    '--dish-accent': colors.accent,
  };
}
