import { gsap, MOBILE_QUERY, MOTION_QUERY, ScrollTrigger } from '../lib/motion';
import { closingScene } from './closing-scene';
import { diningRoomScene } from './dining-room-scene';
import { heroScene } from './hero-scene';
import { menuScene } from './menu-scene';
import { orderScene } from './order-scene';
import { reservationScene } from './reservation-scene';
import { ribbonScene } from './ribbon-scene';

/**
 * Scenes are created in document order: each pin pushes down what follows, so ScrollTrigger
 * must have measured it before it measures the next scenes.
 */
export function initScrollScenes(): void {
  gsap
    .matchMedia()
    .add({ allowsMotion: MOTION_QUERY, isMobile: MOBILE_QUERY }, ({ conditions }) => {
      if (!conditions?.allowsMotion) return;
      heroScene();
      menuScene();
      diningRoomScene(Boolean(conditions.isMobile));
      ribbonScene();
      orderScene();
      reservationScene();
      closingScene();
    });

  const refresh = () => {
    ScrollTrigger.refresh();
  };
  window.addEventListener('load', refresh);
  void document.fonts.ready.then(refresh);
}
