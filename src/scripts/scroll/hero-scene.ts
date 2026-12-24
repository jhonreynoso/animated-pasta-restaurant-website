import { queryAllRequired, queryRequired } from '../lib/dom';
import { gsap } from '../lib/motion';

/** Fractions of the viewport each layer sinks while the hero scrolls away. */
const TABLE_DRIFT = 0.16;
const WORD_DRIFT = 0.34;

export function heroScene(): void {
  const hero = queryRequired(document, '[data-hero]', HTMLElement);
  const sink = (targets: HTMLElement[], drift: number) => {
    gsap.to(targets, {
      y: () => window.innerHeight * drift,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.4 },
    });
  };
  sink(queryAllRequired(hero, '[data-hero-table-layer]', HTMLElement), TABLE_DRIFT);
  sink([queryRequired(hero, '[data-hero-word]', HTMLElement)], WORD_DRIFT);
}
