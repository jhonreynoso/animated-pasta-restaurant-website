import { queryRequired } from '../lib/dom';
import { allowsMotion, gsap } from '../lib/motion';
import { createVariantSlot } from '../lib/variant-slot';

const TILT_START_DEG = -30;
const TILT_STEP_DEG = 40;
const IDLE_SWAY_PX = 24;
const IDLE_TURN_DEG = 22;
/** Each ingredient sways a little slower than the previous one, so they never move in sync. */
const IDLE_BASE_SEC = 3.6;
const IDLE_STEP_SEC = 0.5;
/** Travel for an ingredient of depth 1 when the pointer goes from one edge to the other. */
const PARALLAX_X_PX = 60;
const PARALLAX_Y_PX = 40;

/** Ingredients that float around the table and lean away from the pointer. */
export function createFloatingIngredients(root: HTMLElement) {
  const slot = createVariantSlot(root, 'floating-ingredients');
  let idleTweens: gsap.core.Tween[] = [];
  let isHeroVisible = true;

  const startIdle = () => {
    idleTweens.forEach((tween) => {
      tween.kill();
    });
    const photos = slot.elements().map((item) => queryRequired(item, 'img', HTMLImageElement));
    photos.forEach((photo, i) => {
      gsap.set(photo, { rotation: TILT_START_DEG + i * TILT_STEP_DEG });
    });
    if (!allowsMotion()) return;
    idleTweens = photos.map((photo, i) =>
      gsap.to(photo, {
        y: i % 2 === 0 ? -IDLE_SWAY_PX : IDLE_SWAY_PX,
        rotation: `+=${IDLE_TURN_DEG}`,
        duration: IDLE_BASE_SEC + i * IDLE_STEP_SEC,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        paused: !isHeroVisible,
      }),
    );
  };

  const leanFrom = (event: PointerEvent) => {
    if (!allowsMotion()) return;
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    for (const item of slot.elements()) {
      const depth = Number(item.dataset.depth);
      gsap.to(item, {
        x: -x * PARALLAX_X_PX * depth,
        y: -y * PARALLAX_Y_PX * depth,
        duration: 0.9,
        overwrite: 'auto',
      });
    }
  };

  if (window.matchMedia('(hover: hover)').matches) root.addEventListener('pointermove', leanFrom);

  new IntersectionObserver((entries) => {
    isHeroVisible = entries.some((entry) => entry.isIntersecting);
    idleTweens.forEach((tween) => {
      tween.paused(!isHeroVisible);
    });
  }).observe(root);

  startIdle();

  return {
    items: slot.elements,
    show(index: number) {
      slot.show(index);
      startIdle();
    },
  };
}
