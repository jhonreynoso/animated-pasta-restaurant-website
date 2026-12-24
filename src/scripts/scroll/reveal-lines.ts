import { queryAllRequired } from '../lib/dom';
import { gsap } from '../lib/motion';

const LINE_DELAY_SEC = 0.1;

/** Lines of a heading rise from behind their own baseline, once. */
export function revealLines(section: HTMLElement): void {
  queryAllRequired(section, '[data-reveal-line]', HTMLElement).forEach((line, i) => {
    gsap.from(line, {
      yPercent: 110,
      duration: 0.8,
      delay: i * LINE_DELAY_SEC,
      ease: 'power4.out',
      scrollTrigger: { trigger: line.parentElement, start: 'top 84%' },
    });
  });
}
