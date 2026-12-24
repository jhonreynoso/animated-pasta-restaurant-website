import { queryAllRequired, queryRequired } from '../lib/dom';

const MIN_SWIPE_PX = 50;
/** Arrow keys belong to the hero only while it fills most of the screen. */
const KEYBOARD_MAX_SCROLL = 0.5;

const ARROW_STEPS: Readonly<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1 };

export interface DishRequestHandlers {
  goBy: (step: number) => void;
  goTo: (index: number) => void;
}

/** Translates buttons, dishes, arrow keys and swipes into dish changes. */
export function onDishRequest(root: HTMLElement, handlers: DishRequestHandlers): void {
  const onClick = (selector: string, action: () => void) => {
    queryRequired(root, selector, HTMLButtonElement).addEventListener('click', action);
  };
  onClick('[data-previous-dish]', () => {
    handlers.goBy(-1);
  });
  onClick('[data-next-dish]', () => {
    handlers.goBy(1);
  });

  queryAllRequired(root, '[data-table-dish]', HTMLButtonElement).forEach((dish, index) => {
    dish.addEventListener('click', () => {
      handlers.goTo(index);
    });
  });

  listenToArrowKeys(handlers.goBy);
  listenToSwipes(root, handlers.goBy);
}

function listenToArrowKeys(goBy: DishRequestHandlers['goBy']): void {
  window.addEventListener('keydown', (event) => {
    const step = ARROW_STEPS[event.key];
    // With a modifier the arrows are browser shortcuts, such as going back.
    const hasModifier = event.altKey || event.ctrlKey || event.metaKey;
    const isHeroInView = window.scrollY < window.innerHeight * KEYBOARD_MAX_SCROLL;
    if (step === undefined || hasModifier || !isHeroInView) return;
    goBy(step);
  });
}

function listenToSwipes(root: HTMLElement, goBy: DishRequestHandlers['goBy']): void {
  let startX: number | null = null;
  root.addEventListener('pointerdown', (event) => {
    startX = event.clientX;
  });
  root.addEventListener('pointercancel', () => {
    startX = null;
  });
  root.addEventListener('pointerup', (event) => {
    if (startX === null) return;
    const distance = event.clientX - startX;
    startX = null;
    if (Math.abs(distance) > MIN_SWIPE_PX) goBy(distance < 0 ? 1 : -1);
  });
}
