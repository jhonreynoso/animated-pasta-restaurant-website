import { queryAllRequired } from '../lib/dom';
import { gsap } from '../lib/motion';
import { applyStyles } from '../lib/styles';
import { dishPlacement, dishSpacingDeg, ingredientPlacement } from './table-geometry';

const SPIN_SEC = 1.35;
const INTRO_SEC = 1.8;
const INTRO_ANGLE_DEG = -140;

/** Round table seen at an angle; turning it brings a dish to the front. */
export function createServingTable(root: HTMLElement) {
  const dishes = queryAllRequired(root, '[data-table-dish]', HTMLButtonElement);
  const ingredients = queryAllRequired(root, '[data-table-ingredient]', HTMLElement);
  const spacing = dishSpacingDeg(dishes.length);
  const table = { angle: 0 };
  // Kept apart from the animated angle, so interrupting a turn never leaves dishes misaligned.
  let targetAngle = 0;

  const render = () => {
    root.style.setProperty('--table-angle', `${table.angle}deg`);
    dishes.forEach((dish, i) => {
      applyStyles(dish, dishPlacement(i, dishes.length, table.angle));
    });
    ingredients.forEach((ingredient, i) => {
      applyStyles(ingredient, ingredientPlacement(i, ingredients.length, table.angle));
    });
  };

  return {
    markActive(activeIndex: number) {
      dishes.forEach((dish, i) => {
        dish.ariaPressed = String(i === activeIndex);
      });
    },
    jump(step: number) {
      targetAngle += step * spacing;
      table.angle = targetAngle;
      render();
    },
    spin(step: number) {
      targetAngle += step * spacing;
      return gsap.to(table, {
        angle: targetAngle,
        duration: SPIN_SEC,
        ease: 'power3.inOut',
        overwrite: true,
        onUpdate: render,
      });
    },
    playIntro() {
      gsap.from(table, {
        angle: INTRO_ANGLE_DEG,
        duration: INTRO_SEC,
        ease: 'power3.out',
        onUpdate: render,
      });
    },
  };
}
