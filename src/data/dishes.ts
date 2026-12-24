import type { IngredientId } from './ingredients';

export interface DishColors {
  /** Background of the hero and of the dish's menu sheet. */
  background: string;
  /** Body text on top of `background`. */
  text: string;
  /** Giant word and menu heading on top of `background`. */
  accent: string;
}

export interface Dish {
  /** Photo name: `src/assets/images/dishes/<id>.webp`, transparent background. */
  id: string;
  /** Giant word behind the table. Short words look best. */
  word: string;
  /** Full name of the dish. */
  name: string;
  /** One or two short sentences about the dish. */
  description: string;
  /** Whole amount, without currency symbol. */
  price: number;
  colors: DishColors;
  /** Ingredients floating around the hero; repeats are allowed. */
  floatingIngredients: readonly [IngredientId, IngredientId, IngredientId, IngredientId];
  /** Large out-of-focus ingredient close to the camera; needs a `<id>-blurred.webp` photo. */
  blurredIngredient: IngredientId;
  /** Ingredient resting on the wood next to the dish. */
  tableIngredient: IngredientId;
  /** Units already in the order when the page opens. */
  startingQuantity: number;
}

/** The first dish is the one the page opens with. The tables adapt to any number of dishes. */
export const DISHES: readonly [Dish, ...Dish[]] = [
  {
    id: 'pomodoro',
    word: 'Pomodoro',
    name: 'Espaguetis al pomodoro',
    description: 'Tomate cocido despacio, albahaca y parmesano.',
    price: 14,
    colors: { background: '#bd1a17', text: '#fff4e2', accent: '#ffe9c9' },
    floatingIngredients: ['tomato', 'basil', 'garlic', 'roasted-tomato'],
    blurredIngredient: 'tomato',
    tableIngredient: 'roasted-tomato',
    startingQuantity: 1,
  },
  {
    id: 'pesto',
    word: 'Pesto',
    name: 'Trofie al pesto',
    description: 'Albahaca fresca, piñones tostados y buen aceite.',
    price: 15,
    colors: { background: '#2f6420', text: '#f6ffe2', accent: '#d9f27a' },
    floatingIngredients: ['basil', 'garlic', 'lemon', 'basil'],
    blurredIngredient: 'basil',
    tableIngredient: 'basil',
    startingQuantity: 0,
  },
  {
    id: 'carbonara',
    word: 'Carbonara',
    name: 'Rigatoni carbonara',
    description: 'Yema, guanciale dorado y pimienta. Sin crema.',
    price: 16,
    colors: { background: '#f3b02c', text: '#331500', accent: '#8c1d0c' },
    floatingIngredients: ['guanciale', 'garlic', 'guanciale', 'basil'],
    blurredIngredient: 'lemon',
    tableIngredient: 'guanciale',
    startingQuantity: 1,
  },
  {
    id: 'nero',
    word: 'Nero',
    name: 'Espaguetis negros',
    description: 'Tinta de calamar, langostinos, ajo y chile.',
    price: 19,
    colors: { background: '#14202e', text: '#eaf4ff', accent: '#ff7a55' },
    floatingIngredients: ['prawn', 'lemon', 'chili', 'garlic'],
    blurredIngredient: 'prawn',
    tableIngredient: 'prawn',
    startingQuantity: 0,
  },
  {
    id: 'porcini',
    word: 'Porcini',
    name: 'Tagliatelle con porcini',
    description: 'Hongos, trufa negra y mantequilla.',
    price: 21,
    colors: { background: '#d8c3a0', text: '#2c1708', accent: '#6b3517' },
    floatingIngredients: ['porcini-mushroom', 'garlic', 'porcini-mushroom', 'basil'],
    blurredIngredient: 'porcini-mushroom',
    tableIngredient: 'porcini-mushroom',
    startingQuantity: 0,
  },
];
