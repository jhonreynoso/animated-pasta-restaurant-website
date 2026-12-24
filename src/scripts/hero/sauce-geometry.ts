/** Drips of sauce hanging from the edge of a curtain that slides down over the hero. */
export interface Drip {
  /** Horizontal center, as a fraction of the width. */
  position: number;
  /** Thickness, as a fraction of the space each drip has. */
  thickness: number;
  /** How far it runs ahead of the edge, as a fraction of the height. */
  reach: number;
  /** How late it starts, as a fraction of the pour. */
  delay: number;
}

/** Two strokes that make a drip look wet: a line along it and a curve at its tip. */
export interface DripHighlight {
  streak: string;
  streakWidth: number;
  glint: string;
  glintWidth: number;
}

export interface PourFrame {
  /** 0 before the pour, 1 when the sauce covers everything. */
  progress: number;
  width: number;
  height: number;
  drips: readonly Drip[];
}

/** Measures of one drip in pixels. */
interface DripShape {
  x: number;
  radius: number;
  /** Where the drip leaves the edge of the sauce. */
  top: number;
  /** Size of the curve that joins the drip to the edge. */
  fillet: number;
  length: number;
}

const OFFSCREEN_Y = -9;
const MAX_DRIP_RADIUS = 46;
const MIN_DRIP_RADIUS = 3;
/** The tip is slightly wider than the body, like a real drop. */
const TIP_BULGE = 1.02;
/** Shorter drips have no room for highlights. Measured in radii. */
const MIN_HIGHLIGHT_LENGTH = 2.4;

/** Repeatable noise between 0 and 1, so every pour looks the same. */
export function pseudoRandom(seed: number): number {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
}

export function createDrips(count: number): Drip[] {
  return Array.from({ length: count }, (_, i) => ({
    position: (i + 0.5 + (pseudoRandom(i) - 0.5) * 0.5) / count,
    thickness: 0.3 + pseudoRandom(i + 40) * 0.62,
    reach: 0.16 + pseudoRandom(i + 80) ** 1.6 * 0.62,
    delay: pseudoRandom(i + 9) * 0.16,
  }));
}

/** Height of the wavy edge at a horizontal fraction. */
function edgeY(position: number, { progress, height }: PourFrame): number {
  const wave = Math.sin(position * 9 + progress * 5) * 14;
  return -40 + (height + 90) * progress ** 1.9 + wave;
}

function dripShape(drip: Drip, frame: PourFrame): DripShape {
  const { progress, width, height, drips } = frame;
  const space = width / drips.length;
  const radius = Math.min(MAX_DRIP_RADIUS, space * drip.thickness * 0.5) + MIN_DRIP_RADIUS;
  const delay = drip.delay * 0.6;
  const ownProgress = Math.max(0, Math.min(1, (progress - delay) / (1 - delay)));
  // Grows, then is caught up by the curtain.
  const swell = Math.sin(Math.min(1, ownProgress * 1.08) * Math.PI) ** 0.8;
  const length = Math.max(0, drip.reach * height * swell * (0.35 + ownProgress));
  return {
    x: drip.position * width,
    radius,
    top: edgeY(drip.position, frame),
    fillet: Math.min(radius * 1.1, length * 0.5),
    length,
  };
}

function dripOutline({ x, radius, top, fillet, length }: DripShape): string {
  const left = x - radius;
  const right = x + radius;
  const bodyTop = top + fillet;
  const bodyBottom = Math.max(bodyTop, top + length - radius);
  const tipRadius = radius * TIP_BULGE;
  return [
    `L${left - fillet} ${top}`,
    `Q${left} ${top} ${left} ${bodyTop}`,
    `L${x - tipRadius} ${bodyBottom}`,
    `A${tipRadius} ${radius * 1.1} 0 0 0 ${x + tipRadius} ${bodyBottom}`,
    `L${right} ${bodyTop}`,
    `Q${right} ${top} ${right + fillet} ${top}`,
  ].join('');
}

/** Closed SVG path of the sauce at one moment of the pour. */
export function sauceOutline(frame: PourFrame): string {
  const drips = frame.drips.map((drip) => dripOutline(dripShape(drip, frame))).join('');
  const start = `M0 ${OFFSCREEN_Y}L0 ${edgeY(0, frame)}`;
  const end = `L${frame.width} ${edgeY(1, frame)}L${frame.width} ${OFFSCREEN_Y}Z`;
  return start + drips + end;
}

/** One entry per drip; `null` while the drip is too short to shine. */
export function sauceHighlights(frame: PourFrame): (DripHighlight | null)[] {
  return frame.drips.map((drip) => {
    const { x, radius, top, fillet, length } = dripShape(drip, frame);
    if (length <= radius * MIN_HIGHLIGHT_LENGTH) return null;
    const left = x - radius * 0.5;
    const bottom = top + length;
    const streakTop = Math.max(top + fillet, bottom - radius * 3.4);
    return {
      streak: `M${left} ${streakTop}V${bottom - radius * 1.5}`,
      streakWidth: radius * 0.2,
      glint: `M${left} ${bottom - radius * 0.9}q${radius * 0.08} ${radius * 0.5} ${radius * 0.45} ${radius * 0.62}`,
      glintWidth: radius * 0.24,
    };
  });
}
