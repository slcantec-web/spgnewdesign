/**
 * Hand-stitching intro designs for the hero section.
 * All designs are drawn on the same 600 x 330 canvas and are sewn
 * segment by segment (durations in seconds).
 *
 * To lock one design, set STITCH_DESIGN_SETTING to 'vine' | 'dress' | 'hanger'.
 * 'random' shows a different design on each visit.
 */
export type StitchDesignId = 'vine' | 'dress' | 'hanger';

export interface StitchSegment {
  d: string;
  start: number;
  dur: number;
}

export interface StitchDesign {
  id: StitchDesignId;
  label: string;
  segments: StitchSegment[];
  total: number;
}

export const STITCH_DESIGN_SETTING = 'random' as StitchDesignId | 'random';

export const CANVAS = { width: 600, height: 330 };

function build(
  id: StitchDesignId,
  label: string,
  parts: { d: string; dur: number }[]
): StitchDesign {
  let t = 0;
  const segments = parts.map((p) => {
    const seg = { d: p.d, start: t, dur: p.dur };
    t += p.dur;
    return seg;
  });
  return { id, label, segments, total: t };
}

const circle = (cx: number, cy: number, r: number) =>
  `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${r * 2} 0 a ${r} ${r} 0 1 0 ${-r * 2} 0`;

/* 1. Floral vine with leaves */
const vine = build('vine', 'Floral vine', [
  { d: 'M 50 150 C 110 60, 190 60, 240 120 S 340 190, 400 120 S 500 60, 550 130', dur: 2.0 },
  { d: 'M149 79 C 150 50, 175 38, 198 40 C 196 64, 176 80, 149 79 Z', dur: 0.5 },
  { d: 'M316 169 C 312 198, 336 212, 360 208 C 360 184, 342 170, 316 169 Z', dur: 0.5 },
  { d: 'M479 85 C 470 55, 446 42, 424 46 C 428 70, 448 86, 479 85 Z', dur: 0.5 },
  { d: circle(550, 130, 12), dur: 0.4 },
]);

/* 2. A-line dress with scalloped hem */
const dress = build('dress', 'Dress', [
  { d: 'M 265 35 C 268 70, 285 82, 300 82 C 315 82, 332 70, 335 35', dur: 0.6 },
  { d: 'M 265 35 C 262 70, 272 100, 275 125 C 250 150, 215 200, 200 235', dur: 0.8 },
  { d: 'M 335 35 C 338 70, 328 100, 325 125 C 350 150, 385 200, 400 235', dur: 0.8 },
  { d: 'M 275 125 L 325 125', dur: 0.3 },
  { d: 'M 200 235' + ' q 12.5 14 25 0'.repeat(8), dur: 1.0 },
  { d: circle(265, 190, 7), dur: 0.25 },
  { d: circle(300, 205, 7), dur: 0.25 },
  { d: circle(335, 190, 7), dur: 0.25 },
]);

/* 3. Clothes hanger with zigzag hem */
const hanger = build('hanger', 'Hanger', [
  { d: 'M 300 98 C 300 80, 318 74, 318 56 C 318 36, 286 34, 284 54', dur: 0.8 },
  { d: 'M 300 98 L 150 190 C 138 198, 143 212, 160 212', dur: 0.7 },
  { d: 'M 160 212 L 440 212', dur: 0.8 },
  { d: 'M 440 212 C 457 212, 462 198, 450 190 L 300 98', dur: 0.7 },
  { d: 'M 150 250' + ' l 15 -10 l 15 10'.repeat(10), dur: 1.2 },
]);

export const STITCH_DESIGNS: StitchDesign[] = [vine, dress, hanger];

function pickDesign(): StitchDesign {
  if (STITCH_DESIGN_SETTING !== 'random') {
    return STITCH_DESIGNS.find((d) => d.id === STITCH_DESIGN_SETTING) || vine;
  }
  let lastId: string | null = null;
  try {
    lastId = localStorage.getItem('spg_last_stitch');
  } catch {
    // ignore
  }
  const pool = STITCH_DESIGNS.filter((d) => d.id !== lastId);
  const choice = pool[Math.floor(Math.random() * pool.length)] || vine;
  try {
    localStorage.setItem('spg_last_stitch', choice.id);
  } catch {
    // ignore
  }
  return choice;
}

/** Chosen once per page load; Hero and PageBackground share it so their timing matches. */
export const ACTIVE_STITCH_DESIGN: StitchDesign =
  typeof window === 'undefined' ? vine : pickDesign();

export function getTiming(design: StitchDesign) {
  const start = 0.3; // delay before stitching begins
  const nameDelay = start + design.total + 0.1; // shop name fades in
  return {
    start,
    nameDelay,
    contentDelay: nameDelay + 0.5, // headline, text, buttons
    bgDelay: nameDelay + 1.0, // page-wide background photo
  };
}
