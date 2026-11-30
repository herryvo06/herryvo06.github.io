/**
 * Rod geometry (DESIGN.md 5.4), viewBox 0 0 600 200: a quadratic centreline from the butt at
 * the left edge to the tip, bent more as `bend` grows (0 = resting, 1 = a fish on the line).
 */

export const ROD_VIEWBOX = { width: 600, height: 200 };

/** Where the rod lies: butt, resting tip, arch control point, widths, and how far it loads. */
export interface RodShape {
  butt: { x: number; y: number };
  tip: { x: number; y: number };
  control: { x: number; y: number };
  widthButt: number;
  widthTip: number;
  /** Tip and control displacement at bend = 1. */
  droop: { tipX: number; tipY: number; controlY: number };
}

export const DEFAULT_ROD: RodShape = {
  butt: { x: -10, y: 190 },
  tip: { x: 590, y: 44 },
  control: { x: 320, y: 70 },
  widthButt: 10,
  widthTip: 1.6,
  droop: { tipX: -34, tipY: 76, controlY: 22 },
};

/** Point and tangent angle (deg) at t in [0, 1] along the rod. */
export function rodPoint(t: number, bend = 0, shape: RodShape = DEFAULT_ROD) {
  const BUTT = shape.butt;
  // The control point sinks as the rod loads, so the tip droops towards the water.
  const c = { x: shape.control.x, y: shape.control.y + bend * shape.droop.controlY };
  const tip = {
    x: shape.tip.x + bend * shape.droop.tipX,
    y: shape.tip.y + bend * shape.droop.tipY,
  };
  const u = 1 - t;
  const x = u * u * BUTT.x + 2 * u * t * c.x + t * t * tip.x;
  const y = u * u * BUTT.y + 2 * u * t * c.y + t * t * tip.y;
  const dx = 2 * u * (c.x - BUTT.x) + 2 * t * (tip.x - c.x);
  const dy = 2 * u * (c.y - BUTT.y) + 2 * t * (tip.y - c.y);
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

export const rodWidth = (t: number, shape: RodShape = DEFAULT_ROD) =>
  shape.widthButt + (shape.widthTip - shape.widthButt) * Math.pow(t, 0.8);

/** Closed outline of the tapered rod. */
export function rodOutline(bend = 0, shape: RodShape = DEFAULT_ROD, steps = 48): string {
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = rodPoint(t, bend, shape);
    const a = (p.angle * Math.PI) / 180;
    const half = rodWidth(t, shape) / 2;
    const nx = -Math.sin(a) * half;
    const ny = Math.cos(a) * half;
    top.push(`${(p.x - nx).toFixed(2)} ${(p.y - ny).toFixed(2)}`);
    bottom.unshift(`${(p.x + nx).toFixed(2)} ${(p.y + ny).toFixed(2)}`);
  }
  return `M${top.join(" L")} L${bottom.join(" L")} Z`;
}

/** Highlight running along the upper edge, for the rim light. */
export function rodHighlight(bend = 0, shape: RodShape = DEFAULT_ROD, steps = 40): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = 0.02 + (i / steps) * 0.96;
    const p = rodPoint(t, bend, shape);
    const a = (p.angle * Math.PI) / 180;
    const off = rodWidth(t, shape) * 0.24;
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

export function rodTip(bend = 0, shape: RodShape = DEFAULT_ROD) {
  return rodPoint(1, bend, shape);
}
