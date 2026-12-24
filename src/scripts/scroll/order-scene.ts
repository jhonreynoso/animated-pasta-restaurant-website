import { queryRequired } from '../lib/dom';
import { gsap } from '../lib/motion';

const PIN_DISTANCE_PX = 2200;

/** The table rises with a sun behind it and then turns once while the section is pinned. */
export function orderScene(): void {
  const order = queryRequired(document, '[data-order]', HTMLElement);
  const table = queryRequired(order, '[data-order-table]', HTMLElement);

  gsap.fromTo(
    queryRequired(order, '[data-order-sun]', HTMLElement),
    { yPercent: 46, rotation: -30 },
    {
      yPercent: 0,
      rotation: 0,
      ease: 'none',
      scrollTrigger: { trigger: order, start: 'top 90%', end: 'top top', scrub: 0.6 },
    },
  );
  gsap.fromTo(
    table,
    { yPercent: 62 },
    {
      yPercent: 0,
      ease: 'none',
      scrollTrigger: { trigger: order, start: 'top 80%', end: 'top top', scrub: 0.6 },
    },
  );
  gsap.fromTo(
    table,
    { '--spin': '0deg' },
    {
      '--spin': '360deg',
      ease: 'none',
      scrollTrigger: {
        trigger: order,
        pin: queryRequired(order, '[data-order-stage]', HTMLElement),
        scrub: 0.6,
        end: `+=${PIN_DISTANCE_PX}`,
      },
    },
  );
}
