/**
 * Rod geometry (DESIGN.md 5.4), viewBox 0 0 600 200: a quadratic centreline from the butt at
 * the left edge to the tip, bent more as `bend` grows (0 = resting, 1 = a fish on the line).
 */

export const ROD_VIEWBOX = { width: 600, height: 200 };
const BUTT = { x: -10, y: 190 };
const TIP = { x: 590, y: 44 };
const WIDTH_BUTT = 10;
const WIDTH_TIP = 1.6;

function control(bend: number) {
  // The control point sinks as the rod loads, so the tip droops towards the water.
  return { x: 320, y: 70 + bend * 22 };
}

function tipAt(bend: number) {
  return { x: TIP.x - bend * 34, y: TIP.y + bend * 76 };
}

/** Point and tangent angle (deg) at t in [0, 1] along the rod. */
export function rodPoint(t: number, bend = 0) {
  const c = control(bend);
  const tip = tipAt(bend);
  const u = 1 - t;
  const x = u * u * BUTT.x + 2 * u * t * c.x + t * t * tip.x;
  const y = u * u * BUTT.y + 2 * u * t * c.y + t * t * tip.y;
  const dx = 2 * u * (c.x - BUTT.x) + 2 * t * (tip.x - c.x);
  const dy = 2 * u * (c.y - BUTT.y) + 2 * t * (tip.y - c.y);
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

export const rodWidth = (t: number) => WIDTH_BUTT + (WIDTH_TIP - WIDTH_BUTT) * Math.pow(t, 0.8);

/** Closed outline of the tapered rod. */
export function rodOutline(bend = 0, steps = 48): string {
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = rodPoint(t, bend);
    const a = (p.angle * Math.PI) / 180;
    const half = rodWidth(t) / 2;
    const nx = -Math.sin(a) * half;
    const ny = Math.cos(a) * half;
    top.push(`${(p.x - nx).toFixed(2)} ${(p.y - ny).toFixed(2)}`);
    bottom.unshift(`${(p.x + nx).toFixed(2)} ${(p.y + ny).toFixed(2)}`);
  }
  return `M${top.join(" L")} L${bottom.join(" L")} Z`;
}

/** Highlight running along the upper edge, for the rim light. */
export function rodHighlight(bend = 0, steps = 40): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = 0.02 + (i / steps) * 0.96;
    const p = rodPoint(t, bend);
    const a = (p.angle * Math.PI) / 180;
    const off = rodWidth(t) * 0.24;
    pts.push(`${(p.x + Math.sin(a) * off).toFixed(2)} ${(p.y - Math.cos(a) * off).toFixed(2)}`);
  }
  return `M${pts.join(" L")}`;
}

/** Where the bamboo nodes sit: closer together towards the tip. */
export const ROD_NODES = [0.14, 0.27, 0.39, 0.5, 0.6, 0.69, 0.77, 0.84, 0.9];
/** Line guides under the rod. */
export const ROD_GUIDES = [0.46, 0.66, 0.82, 0.94];
/** Where the kingfisher perches (t along the rod). */
export const ROD_PERCH_T = 0.72;

export function rodTip(bend = 0) {
  return rodPoint(1, bend);
}
