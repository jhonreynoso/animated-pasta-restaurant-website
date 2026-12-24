import { queryAllRequired, queryRequired } from '../lib/dom';
import { gsap, isMobile } from '../lib/motion';
import {
  createDrips,
  sauceHighlights,
  sauceOutline,
  type DripHighlight,
  type PourFrame,
} from './sauce-geometry';
import { DESKTOP_DRIPS, MOBILE_DRIPS } from './drip-count';

/** The translucent layer behind goes slightly ahead of the main one. */
const BACK_LAYER_SPEED = 1.12;
const BACK_LAYER_LEAD = 0.03;

const backLayerProgress = (progress: number) =>
  Math.min(1, progress * BACK_LAYER_SPEED + BACK_LAYER_LEAD);

function drawStroke(path: SVGPathElement, shape: string, width: number): void {
  path.setAttribute('d', shape);
  path.setAttribute('stroke-width', String(width));
}

/** Curtain of sauce that pours over the hero in the color of the next dish. */
export function createSauceCurtain(root: HTMLElement) {
  const curtain = queryRequired(root, '[data-sauce]', SVGSVGElement);
  const backLayer = queryRequired(curtain, '[data-sauce-back]', SVGPathElement);
  const frontLayer = queryRequired(curtain, '[data-sauce-front]', SVGPathElement);
  const highlights = queryAllRequired(curtain, '[data-drip-highlight]', SVGGElement).map(
    (group) => ({
      streak: queryRequired(group, '[data-streak]', SVGPathElement),
      glint: queryRequired(group, '[data-glint]', SVGPathElement),
    }),
  );

  const drawHighlights = (shapes: readonly (DripHighlight | null)[]) => {
    highlights.forEach(({ streak, glint }, i) => {
      const shape = shapes[i];
      drawStroke(streak, shape?.streak ?? '', shape?.streakWidth ?? 0);
      drawStroke(glint, shape?.glint ?? '', shape?.glintWidth ?? 0);
    });
  };

  const draw = (frame: PourFrame) => {
    const backFrame = { ...frame, progress: backLayerProgress(frame.progress) };
    backLayer.setAttribute('d', sauceOutline(backFrame));
    frontLayer.setAttribute('d', sauceOutline(frame));
    drawHighlights(sauceHighlights(frame));
  };

  return {
    pour(color: string, durationSec: number) {
      const frame: PourFrame = {
        progress: 0,
        width: window.innerWidth,
        height: root.offsetHeight,
        drips: createDrips(isMobile() ? MOBILE_DRIPS : DESKTOP_DRIPS),
      };
      curtain.style.setProperty('--sauce-color', color);
      return gsap.to(frame, {
        progress: 1,
        duration: durationSec,
        ease: 'power1.in',
        onUpdate() {
          draw(frame);
        },
      });
    },
    clear() {
      backLayer.setAttribute('d', '');
      frontLayer.setAttribute('d', '');
      drawHighlights([]);
    },
  };
}
