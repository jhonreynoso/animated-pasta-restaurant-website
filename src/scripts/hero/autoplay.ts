import { queryRequired } from '../lib/dom';

const INTERVAL_MS = 4000;
/** Fraction of the viewport after which the hero counts as left behind. */
const MAX_SCROLL = 0.4;

export interface Autoplay {
  start: () => void;
  stop: () => void;
}

/** Advances periodically while the hero is in view, and wires its pause button. */
export function createAutoplay(root: HTMLElement, advance: () => void): Autoplay {
  const toggle = queryRequired(root, '[data-autoplay-toggle]', HTMLButtonElement);
  const info = queryRequired(root, '[data-dish-info]', HTMLElement);
  let isPlaying = false;

  const setPlaying = (value: boolean) => {
    isPlaying = value;
    toggle.textContent = value ? 'Pausar' : 'Reproducir';
    // Announcing every automatic change would interrupt screen reader users.
    info.ariaLive = value ? 'off' : 'polite';
  };

  toggle.addEventListener('click', () => {
    setPlaying(!isPlaying);
  });

  window.setInterval(() => {
    const isInView = !document.hidden && window.scrollY < window.innerHeight * MAX_SCROLL;
    if (isPlaying && isInView) advance();
  }, INTERVAL_MS);

  return {
    start() {
      setPlaying(true);
    },
    stop() {
      setPlaying(false);
    },
  };
}
