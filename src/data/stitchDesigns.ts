/**
 * Hand-stitching intro designs, sewn inside an embroidery hoop.
 *
 * Every design is drawn around (0,0) = the centre of the fabric and is
 * generated mathematically, so left/right and rotational symmetry is exact.
 * Durations are in seconds.
 *
 * To lock one design, set STITCH_DESIGN_SETTING to 'wreath' | 'rosette' | 'bouquet'.
 * 'random' shows a different design on each visit.
 */
export type StitchDesignId = 'wreath' | 'rosette' | 'bouquet';

export interface StitchSegment {
  d: string;
  start: number;
  dur: number;
  /** stroke width of the stitch line (default 2.6) */
  width?: number;
}

export interface StitchDesign {
  id: StitchDesignId;
  label: string;
  segments: StitchSegment[];
  total: number;
}

export const STITCH_DESIGN_SETTING = 'random' as StitchDesignId | 'random';

/** Hoop layout (SVG units). The fabric circle is centred at (cx, cy). */
export const CANVAS = { width: 600, height: 410, cx: 300, cy: 180, fabricR: 130 };

/* ------------------------------ geometry helpers ------------------------------ */
type P = [number, number];
const f = (n: number) => Math.round(n * 10) / 10;
const rad = (deg: number) => (deg * Math.PI) / 180;
const rot = ([x, y]: P, deg: number): P => {
  const a = rad(deg);
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
};
const s = ([x, y]: P) => `${f(x)} ${f(y)}`;

/** Circle that starts at the top and runs clockwise. */
const ring = (r: number, cx = 0, cy = 0) =>
  `M ${f(cx)} ${f(cy - r)} a ${r} ${r} 0 1 1 0 ${2 * r} a ${r} ${r} 0 1 1 0 ${-2 * r}`;

/** Almond-shaped petal pointing "up" from radius r0 to r1, rotated by deg around (cx,cy). */
function petal(r0: number, r1: number, w: number, deg: number, cx = 0, cy = 0): string {
  const L = r1 - r0;
  const raw: P[] = [
    [0, -r0],
    [w, -r0 - L * 0.3],
    [w, -r0 - L * 0.75],
    [0, -r1],
    [-w, -r0 - L * 0.75],
    [-w, -r0 - L * 0.3],
    [0, -r0],
  ];
  const q = raw.map((p) => {
    const r = rot(p, deg);
    return [r[0] + cx, r[1] + cy] as P;
  });
  return `M ${s(q[0])} C ${s(q[1])}, ${s(q[2])}, ${s(q[3])} C ${s(q[4])}, ${s(q[5])}, ${s(q[6])} Z`;
}

/** Leaf from base point B in direction `deg`, length L, half-width w. */
function leaf(B: P, deg: number, L: number, w: number): string {
  const d: P = [Math.cos(rad(deg)), Math.sin(rad(deg))];
  const n: P = [-d[1], d[0]];
  const at = (t: number, k: number): P => [
    B[0] + d[0] * L * t + n[0] * w * k,
    B[1] + d[1] * L * t + n[1] * w * k,
  ];
  return `M ${s(B)} C ${s(at(0.3, 1))}, ${s(at(0.75, 0.8))}, ${s(at(1, 0))} C ${s(at(0.75, -0.8))}, ${s(
    at(0.3, -1)
  )}, ${s(B)} Z`;
}

/** Same leaf, mirrored left <-> right. */
const mirrorLeaf = (B: P, deg: number, L: number, w: number) => leaf([-B[0], B[1]], 180 - deg, L, w);

function build(
  id: StitchDesignId,
  label: string,
  parts: { d: string; dur: number; width?: number }[]
): StitchDesign {
  let t = 0;
  const segments = parts.map((p) => {
    const seg: StitchSegment = { d: p.d, start: t, dur: p.dur, width: p.width };
    t += p.dur;
    return seg;
  });
  return { id, label, segments, total: t };
}

const BOW = (cy: number) =>
  `M 0 ${cy} C -12 ${cy - 12}, -26 ${cy - 2}, -16 ${cy + 8} C -10 ${cy + 14}, -2 ${cy + 8}, 0 ${cy} ` +
  `C 2 ${cy + 8}, 10 ${cy + 14}, 16 ${cy + 8} C 26 ${cy - 2}, 12 ${cy - 12}, 0 ${cy} Z`;

/* ------------------------------ 1. Laurel wreath + SP monogram ------------------------------ */
const WR = 88;
const arcPt = (deg: number): P => [WR * Math.cos(rad(deg)), WR * Math.sin(rad(deg))];

const wreathParts: { d: string; dur: number; width?: number }[] = [];
// left branch (bottom -> top, through the left side)
wreathParts.push({ d: `M ${s(arcPt(100))} A ${WR} ${WR} 0 0 1 ${s(arcPt(245))}`, dur: 0.4 });
for (let k = 0; k < 8; k++) {
  const a = 104 + k * 19;
  wreathParts.push({ d: leaf(arcPt(a), a + (k % 2 === 0 ? 52 : 128), 30, 9), dur: 0.1 });
}
// right branch = exact mirror of the left one
wreathParts.push({ d: `M ${s(arcPt(80))} A ${WR} ${WR} 0 0 0 ${s(arcPt(-65))}`, dur: 0.4 });
for (let k = 0; k < 8; k++) {
  const a = 104 + k * 19;
  wreathParts.push({ d: mirrorLeaf(arcPt(a), a + (k % 2 === 0 ? 52 : 128), 30, 9), dur: 0.1 });
}
// monogram "S" and "P"
wreathParts.push({
  d: 'M -8 -22 C -14 -36, -42 -34, -42 -17 C -42 1, -8 -1, -8 17 C -8 35, -36 36, -42 22',
  dur: 0.6,
  width: 3.4,
});
wreathParts.push({
  d: 'M 10 32 L 10 -32 L 24 -32 C 48 -32, 48 2, 24 2 L 10 2',
  dur: 0.5,
  width: 3.4,
});
// bow at the bottom, sparkle at the top
wreathParts.push({ d: BOW(92), dur: 0.35 });
wreathParts.push({
  d: 'M 0 -104 L 3.5 -96 L 12 -92 L 3.5 -88 L 0 -80 L -3.5 -88 L -12 -92 L -3.5 -96 Z',
  dur: 0.25,
});
const wreath = build('wreath', 'Laurel wreath monogram', wreathParts);

/* ------------------------------ 2. Eight-fold rosette ------------------------------ */
const rosetteParts: { d: string; dur: number; width?: number }[] = [{ d: ring(114), dur: 0.7 }];
for (let i = 0; i < 8; i++) {
  rosetteParts.push({ d: petal(14, 98, 17, i * 45), dur: 0.2 });
  rosetteParts.push({ d: petal(14, 70, 8, i * 45 + 22.5), dur: 0.12 });
}
rosetteParts.push({ d: ring(24), dur: 0.3 });
rosetteParts.push({ d: ring(10), dur: 0.25 });
const rosette = build('rosette', 'Rosette', rosetteParts);

/* ------------------------------ 3. Symmetric bouquet ------------------------------ */
const bouquetParts: { d: string; dur: number; width?: number }[] = [];
bouquetParts.push({ d: 'M 0 -28 C 3 20, -3 66, 0 96', dur: 0.6 });
for (const [by, deg, len, w] of [
  [74, 196, 40, 11],
  [52, 214, 46, 12],
] as [number, number, number, number][]) {
  bouquetParts.push({ d: leaf([0, by], deg, len, w), dur: 0.25 });
  bouquetParts.push({ d: mirrorLeaf([0, by], deg, len, w), dur: 0.25 });
}
for (const side of [-1, 1]) {
  const fx = side * 68;
  const fy = -12;
  bouquetParts.push({ d: `M 0 40 C ${side * 26} 34, ${side * 54} 18, ${fx} ${fy + 14}`, dur: 0.4 });
  for (let i = 0; i < 5; i++) {
    bouquetParts.push({ d: petal(6, 28, 9, i * 72, fx, fy), dur: 0.08 });
  }
  bouquetParts.push({ d: ring(5, fx, fy), dur: 0.12 });
}
for (let i = 0; i < 8; i++) {
  bouquetParts.push({ d: petal(12, 44, 11, i * 45, 0, -40), dur: 0.1 });
}
bouquetParts.push({ d: ring(10, 0, -40), dur: 0.25 });
bouquetParts.push({ d: BOW(100), dur: 0.35 });
const bouquet = build('bouquet', 'Bouquet', bouquetParts);

/* ------------------------------ selection + timing ------------------------------ */
export const STITCH_DESIGNS: StitchDesign[] = [wreath, rosette, bouquet];

function pickDesign(): StitchDesign {
  if (STITCH_DESIGN_SETTING !== 'random') {
    return STITCH_DESIGNS.find((d) => d.id === STITCH_DESIGN_SETTING) || wreath;
  }
  let lastId: string | null = null;
  try {
    lastId = localStorage.getItem('spg_last_stitch');
  } catch {
    // ignore
  }
  const pool = STITCH_DESIGNS.filter((d) => d.id !== lastId);
  const choice = pool[Math.floor(Math.random() * pool.length)] || wreath;
  try {
    localStorage.setItem('spg_last_stitch', choice.id);
  } catch {
    // ignore
  }
  return choice;
}

/** Chosen once per page load; Hero and PageBackground share it so their timing matches. */
export const ACTIVE_STITCH_DESIGN: StitchDesign =
  typeof window === 'undefined' ? wreath : pickDesign();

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
