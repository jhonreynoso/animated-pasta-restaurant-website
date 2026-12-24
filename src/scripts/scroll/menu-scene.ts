import { queryAllRequired, queryRequired } from '../lib/dom';
import { gsap } from '../lib/motion';
import { revealLines } from './reveal-lines';

/** From the sheet peeking at the bottom of the screen until it fills it. */
const whileEntering = (sheet: HTMLElement): ScrollTrigger.Vars => ({
  trigger: sheet,
  start: 'top bottom',
  end: 'top top',
});

export function menuScene(): void {
  const menu = queryRequired(document, '[data-menu]', HTMLElement);
  const sheets = queryAllRequired(menu, '[data-menu-sheet]', HTMLElement);
  revealLines(menu);
  sheets.forEach((sheet, i) => {
    animateSheet(sheet);
    const nextSheet = sheets[i + 1];
    if (nextSheet) coverSheet(sheet, nextSheet);
  });
}

function animateSheet(sheet: HTMLElement): void {
  gsap.from(queryRequired(sheet, '[data-sheet-photo]', HTMLImageElement), {
    rotation: -24,
    scale: 0.78,
    ease: 'none',
    scrollTrigger: { ...whileEntering(sheet), scrub: 0.5 },
  });
  gsap.fromTo(
    queryRequired(sheet, '[data-sheet-ghost]', HTMLElement),
    { xPercent: 18 },
    { xPercent: -6, ease: 'none', scrollTrigger: { ...whileEntering(sheet), scrub: 0.5 } },
  );
  crossIngredient(sheet, '[data-sheet-ingredient="top"]', {
    from: { y: -120, rotation: 60 },
    to: { y: 60, rotation: -10 },
  });
  crossIngredient(sheet, '[data-sheet-ingredient="bottom"]', {
    from: { y: 260, rotation: -70 },
    to: { y: -60, rotation: 20 },
  });
}

function crossIngredient(
  sheet: HTMLElement,
  selector: string,
  path: { from: gsap.TweenVars; to: gsap.TweenVars },
): void {
  gsap.fromTo(queryRequired(sheet, selector, HTMLImageElement), path.from, {
    ...path.to,
    ease: 'none',
    scrollTrigger: { trigger: sheet, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
  });
}

/** The covered sheet darkens and climbs slowly, as if it were further away. */
function coverSheet(sheet: HTMLElement, nextSheet: HTMLElement): void {
  gsap.fromTo(
    sheet,
    { '--shade': 0, yPercent: 0 },
    {
      '--shade': 0.62,
      yPercent: -14,
      ease: 'none',
      scrollTrigger: { ...whileEntering(nextSheet), scrub: true },
    },
  );
}
