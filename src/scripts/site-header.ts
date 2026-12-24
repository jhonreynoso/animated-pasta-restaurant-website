import { queryRequired } from './lib/dom';

/** Fraction of the viewport to scroll before the header shrinks into a pill. */
const COMPACT_AFTER = 0.8;

export function initSiteHeader(): void {
  const header = queryRequired(document, '[data-site-header]', HTMLElement);
  const update = () => {
    header.classList.toggle('is-compact', window.scrollY > window.innerHeight * COMPACT_AFTER);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}
