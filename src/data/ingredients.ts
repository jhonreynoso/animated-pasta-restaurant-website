/**
 * Every loose ingredient the page can show, with the label visitors read.
 * The key is also the photo name: `src/assets/images/ingredients/<key>.webp`.
 */
export const INGREDIENT_LABELS = {
  tomato: 'Tomate',
  'roasted-tomato': 'Tomate asado',
  basil: 'Albahaca',
  garlic: 'Ajo',
  lemon: 'Limón',
  guanciale: 'Guanciale',
  prawn: 'Langostino',
  chili: 'Chile',
  'porcini-mushroom': 'Porcini',
} as const satisfies Record<string, string>;

export type IngredientId = keyof typeof INGREDIENT_LABELS;
