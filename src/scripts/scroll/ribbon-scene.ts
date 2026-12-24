import { queryRequired } from '../lib/dom';
import { gsap } from '../lib/motion';

export function ribbonScene(): void {
  const ribbon = queryRequired(document, '[data-ribbon]', HTMLElement);
  gsap.fromTo(
    queryRequired(ribbon, '[data-ribbon-track]', HTMLElement),
    { xPercent: -34 },
    {
      xPercent: -4,
      ease: 'none',
      scrollTrigger: { trigger: ribbon, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    },
  );
}
