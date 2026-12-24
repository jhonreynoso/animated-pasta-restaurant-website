import type { StyleDeclarations } from '../lib/styles';

/** Height of the table divided by its width: a circle seen at a low angle. */
export const TABLE_TILT = 0.42;

/** Angle, clockwise on screen, of the point of the table closest to the visitor. */
const FRONT_DEG = 90;

/** Distances are fractions of the table width. */
const DISH_ORBIT = 0.345;
const DISH_LIFT = 0.03;
const INGREDIENT_ORBIT = 0.41;
const INGREDIENT_TURN_DEG = 50;

interface OrbitPoint {
  x: number;
  y: number;
  /** 0 at the far edge of the table, 1 at the front. */
  nearness: number;
}

/** Position on the flattened circle, relative to the center of the table. */
function orbitPoint(angleDeg: number, orbit: number): OrbitPoint {
  const radians = (angleDeg * Math.PI) / 180;
  const depth = Math.sin(radians);
  return {
    x: Math.cos(radians) * orbit,
    y: depth * orbit * TABLE_TILT,
    nearness: (depth + 1) / 2,
  };
}

/** Degrees between two neighboring dishes. */
export const dishSpacingDeg = (count: number) => 360 / count;

/** Dishes grow quickly near the front, so the selected one clearly stands out. */
export function dishPlacement(index: number, count: number, tableAngleDeg: number) {
  const angle = FRONT_DEG + tableAngleDeg - index * dishSpacingDeg(count);
  const { x, y, nearness } = orbitPoint(angle, DISH_ORBIT);
  return {
    '--x': x,
    '--y': y - DISH_LIFT,
    '--scale': 0.52 + 0.5 * nearness ** 2,
    // One above the ingredients at the same depth.
    'z-index': Math.round(nearness * 100) + 1,
  } satisfies StyleDeclarations;
}

/** Ingredients rest on the wood halfway between two dishes. */
export function ingredientPlacement(index: number, count: number, tableAngleDeg: number) {
  const angle = FRONT_DEG + tableAngleDeg - (index + 0.5) * dishSpacingDeg(count);
  const { x, y, nearness } = orbitPoint(angle, INGREDIENT_ORBIT);
  return {
    '--x': x,
    '--y': y,
    '--scale': 0.45 + 0.7 * nearness,
    '--turn': `${index * INGREDIENT_TURN_DEG}deg`,
    'z-index': Math.round(nearness * 100),
  } satisfies StyleDeclarations;
}
