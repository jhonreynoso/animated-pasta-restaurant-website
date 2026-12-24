import { allowsMotion } from '../lib/motion';
import { queryRequired } from '../lib/dom';
import { createAutoplay } from './autoplay';
import { createDishCarousel } from './dish-carousel';
import { onDishRequest } from './hero-input';

export function initHero(): void {
  const root = queryRequired(document, '[data-hero]', HTMLElement);
  const carousel = createDishCarousel(root);
  const autoplay = createAutoplay(root, () => {
    carousel.goBy(1);
  });

  // Choosing a dish by hand means the visitor wants to look at it: stop moving it away.
  onDishRequest(root, {
    goBy(step) {
      autoplay.stop();
      carousel.goBy(step);
    },
    goTo(index) {
      autoplay.stop();
      carousel.goTo(index);
    },
  });

  if (allowsMotion()) {
    carousel.playIntro();
    autoplay.start();
  } else {
    autoplay.stop();
  }
}
