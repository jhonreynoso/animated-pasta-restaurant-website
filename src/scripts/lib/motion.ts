import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// The address bar of mobile browsers resizes the viewport; refreshing then makes pins jump.
ScrollTrigger.config({ ignoreMobileResize: true });

/** Keep in sync with the `width < 900px` media queries of the components. */
export const MOBILE_QUERY = '(width < 900px)';
export const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';

/** Read on every use, because visitors can change the setting with the page open. */
export const allowsMotion = () => window.matchMedia(MOTION_QUERY).matches;
export const isMobile = () => window.matchMedia(MOBILE_QUERY).matches;

export { gsap, ScrollTrigger };
