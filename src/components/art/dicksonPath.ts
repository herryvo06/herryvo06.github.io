/**
 * The Dickson golden fish's path (DESIGN.md 8.8): the four real roots of D4,1(x) = x^4 - 3x^2 + 1
 * from dickson.json, mapped onto a horizontal axis. Reciprocal pairs are joined by arcs (positive
 * pair above the axis, negative pair below); the fish swims a closed figure-8 through all four.
 */
import dickson from "../../data/dickson.json";
import { CONSTELLATION } from "./lakeLayout";

export type Point = { x: number; y: number };

const { cx, axisY, unit, arc } = CONSTELLATION;
const toX = (root: number) => cx + root * unit;

/** The four roots as star points, left to right: -phi, -1/phi, 1/phi, phi. */
export const ROOT_POINTS: Point[] = [...dickson.roots]
  .sort((a, b) => a - b)
  .map((r) => ({ x: toX(r), y: axisY }));

const [nPhi, nInv, pInv, pPhi] = ROOT_POINTS;
const mid = (a: Point, b: Point) => (a.x + b.x) / 2;

/** Constellation arcs: positive pair above the axis, negative pair below (SVG path data). */
export const CONSTELLATION_ARCS = {
  positive: `M${pInv.x} ${axisY} Q ${mid(pInv, pPhi)} ${axisY - arc * 2} ${pPhi.x} ${axisY}`,
  negative: `M${nPhi.x} ${axisY} Q ${mid(nPhi, nInv)} ${axisY + arc * 2} ${nInv.x} ${axisY}`,
};

/** Waypoints of the closed figure-8: each pair is circled once, crossing the centre twice. */
const WAYPOINTS: Point[] = [
  nPhi,
  { x: mid(nPhi, nInv), y: axisY + arc },
  nInv,
  { x: cx, y: axisY - 14 },
  pInv,
  { x: mid(pInv, pPhi), y: axisY - arc },
  pPhi,
  { x: mid(pInv, pPhi), y: axisY + arc },
  pInv,
  { x: cx, y: axisY + 14 },
  nInv,
  { x: mid(nPhi, nInv), y: axisY - arc },
];

/** Closed Catmull-Rom spline through the waypoints, sampled into a lookup table by length. */
function sample(points: Point[], perSegment = 24) {
  const pts: Point[] = [];
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    for (let k = 0; k < perSegment; k++) {
      const t = k / perSegment;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 *
        (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      pts.push({ x: f(p0.x, p1.x, p2.x, p3.x), y: f(p0.y, p1.y, p2.y, p3.y) });
    }
  }
  pts.push(pts[0]);
  const lengths = [0];
  for (let i = 1; i < pts.length; i++)
    lengths.push(lengths[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return { pts, lengths };
}

const LUT = sample(WAYPOINTS);
export const PATH_LENGTH = LUT.lengths[LUT.lengths.length - 1];

/** Position and heading (deg) at distance s along the loop (wraps around). */
export function pathAt(s: number): Point & { angle: number } {
  const L = PATH_LENGTH;
  const d = ((s % L) + L) % L;
  let lo = 0;
  let hi = LUT.lengths.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (LUT.lengths[m] <= d) lo = m;
    else hi = m;
  }
  const a = LUT.pts[lo];
  const b = LUT.pts[hi];
  const span = LUT.lengths[hi] - LUT.lengths[lo] || 1;
  const t = (d - LUT.lengths[lo]) / span;
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    angle: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI,
  };
}

/** The whole loop as SVG path data (for debugging and the preview). */
export const PATH_D = `M${LUT.pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L")} Z`;
