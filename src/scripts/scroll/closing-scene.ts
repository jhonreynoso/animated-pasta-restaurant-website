import { queryAllRequired, queryRequired } from '../lib/dom';
import { gsap } from '../lib/motion';

const FALL_TURN_DEG = 200;

/** The brand rises while the ingredients fall from above. */
export function closingScene(): void {
  const closing = queryRequired(document, '[data-closing]', HTMLElement);
  gsap.from(queryRequired(closing, '[data-closing-brand]', HTMLElement), {
    yPercent: 70,
    ease: 'none',
    scrollTrigger: { trigger: closing, start: 'top bottom', end: 'bottom bottom', scrub: 0.5 },
  });
  gsap.from(queryAllRequired(closing, '[data-closing-ingredient]', HTMLImageElement), {
    y: -260,
    rotation: (i: number) => (i % 2 === 0 ? -FALL_TURN_DEG : FALL_TURN_DEG),
    ease: 'none',
    scrollTrigger: { trigger: closing, start: 'top 90%', end: 'bottom bottom', scrub: 0.8 },
  });
}
