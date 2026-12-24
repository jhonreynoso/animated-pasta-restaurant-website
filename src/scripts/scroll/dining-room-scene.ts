import { queryAllRequired, queryRequired } from '../lib/dom';
import { gsap } from '../lib/motion';

const PIN_DISTANCE_PX = 1700;
const ARCH_DESKTOP = 'inset(12% 33% 0% 33% round 30vw 30vw 0vw 0vw)';
const ARCH_MOBILE = 'inset(22% 12% 8% 12% round 40vw 40vw 0vw 0vw)';
const FULL_SCREEN = 'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)';

/** An arch opens until the room fills the screen, and then the text comes in. */
export function diningRoomScene(isMobile: boolean): void {
  const room = queryRequired(document, '[data-dining-room]', HTMLElement);
  const find = (name: string) => queryRequired(room, `[data-room-${name}]`, HTMLElement);

  // Positions and durations are fractions of the pinned scroll.
  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: room,
        pin: find('stage'),
        scrub: 0.6,
        end: `+=${PIN_DISTANCE_PX}`,
      },
    })
    .fromTo(
      find('arch'),
      { clipPath: isMobile ? ARCH_MOBILE : ARCH_DESKTOP },
      { clipPath: FULL_SCREEN, duration: 0.5 },
      0,
    )
    .fromTo(find('photo'), { scale: 1.45 }, { scale: 1.04, duration: 1 }, 0)
    .from(find('shade'), { opacity: 0, duration: 0.22 }, 0.42)
    .from(
      queryAllRequired(room, '[data-room-word]', HTMLElement),
      { yPercent: 60, opacity: 0, duration: 0.16, stagger: 0.07 },
      0.48,
    )
    .from(find('text'), { opacity: 0, duration: 0.12 }, 0.84);
}
