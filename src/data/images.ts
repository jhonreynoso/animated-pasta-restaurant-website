import type { ImageMetadata } from 'astro';
import type { Dish } from './dishes';
import type { IngredientId } from './ingredients';

const photos = import.meta.glob<ImageMetadata>('../assets/images/{dishes,ingredients}/*.webp', {
  eager: true,
  import: 'default',
});

/** Throws at build time, so a typo in the data never reaches production. */
function findPhoto(name: string): ImageMetadata {
  const path = `../assets/images/${name}.webp`;
  const photo = photos[path];
  if (!photo) throw new Error(`Missing photo: src/assets/images/${name}.webp`);
  return photo;
}

export const dishPhoto = (dish: Dish) => findPhoto(`dishes/${dish.id}`);

export const ingredientPhoto = (id: IngredientId) => findPhoto(`ingredients/${id}`);

export const blurredIngredientPhoto = (id: IngredientId) => findPhoto(`ingredients/${id}-blurred`);
