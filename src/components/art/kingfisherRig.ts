/**
 * Kingfisher rig (DESIGN.md 5.2): parts, joints and poses as plain data.
 * Each pose is a set of part transforms around joints, so any two poses can be tweened.
 */

export const KINGFISHER_PARTS = [
  "body",
  "head",
  "beak",
  "eye",
  "wingL",
  "wingR",
  "tail",
  "feet",
] as const;
export type KingfisherPart = (typeof KINGFISHER_PARTS)[number];

/** Rigged groups: the 8 parts plus the whole bird and the fish it can hold. */
export type Rigged = KingfisherPart | "root" | "fish";
export const RIGGED: Rigged[] = ["root", ...KINGFISHER_PARTS, "fish"];

export const KINGFISHER_POSES = ["perched", "alert", "dive", "swim", "holding", "nav"] as const;
export type KingfisherPose = (typeof KINGFISHER_POSES)[number];

/** Rotation (deg), offset, scale and opacity of one part, applied around its joint. */
export type PartTransform = { r: number; x: number; y: number; sx: number; sy: number; o: number };
type PoseDef = Partial<Record<Rigged, Partial<PartTransform>>>;

const IDENTITY: PartTransform = { r: 0, x: 0, y: 0, sx: 1, sy: 1, o: 1 };

/** Joint (pivot) of each rigged group, in viewBox units (0 0 240 180). */
export const JOINTS: Record<Rigged, [number, number]> = {
  root: [110, 92],
  body: [96, 92],
  head: [114, 62],
  beak: [146, 48],
  eye: [134, 44],
  wingL: [112, 64],
  wingR: [110, 62],
  tail: [74, 114],
  feet: [96, 116],
  fish: [175, 51],
};

/** Fixed axis (deg) each part scales along, so `sy` slims a part across its own length. */
const AXES: Partial<Record<Rigged, number>> = { body: -48, wingL: -50, wingR: -50, tail: 58 };

const POSES: Record<KingfisherPose, PoseDef> = {
  perched: { fish: { o: 0 } },
  // Head forward and down, watching the water; tail flicked up.
  alert: {
    root: { r: 6 },
    head: { r: 14, x: 4, y: 3 },
    eye: { sx: 1.1, sy: 1.1 },
    wingL: { r: -2 },
    wingR: { r: -2 },
    tail: { r: -14 },
    fish: { o: 0 },
  },
  // Streamlined plunge: head in line with the body, wings swept back, beak down.
  dive: {
    root: { r: 96, x: -12, y: -24 },
    body: { sy: 0.8 },
    head: { r: -52, x: 4, y: -2 },
    wingL: { r: 3, x: -1, y: -2, sy: 0.62 },
    wingR: { r: 2, x: -1, y: -2, sy: 0.62 },
    tail: { r: 10, sy: 0.8 },
    feet: { sx: 0.5, sy: 0.5, o: 0 },
    fish: { o: 0 },
  },
  // Underwater streamline, nearly level; wings half open to steer.
  swim: {
    root: { r: 54, x: -6, y: -10 },
    body: { sy: 0.82 },
    head: { r: -52, x: 4, y: -2 },
    wingL: { r: -8, sy: 0.78 },
    wingR: { r: -14, sy: 0.78 },
    tail: { r: 10, sy: 0.8 },
    feet: { sx: 0.5, sy: 0.5, o: 0 },
    fish: { o: 0 },
  },
  // Back on the perch with the catch: head raised, golden fish in the beak.
  holding: {
    head: { r: -8, x: -1, y: -1 },
    tail: { r: -4 },
  },
  // Compact, upright silhouette for the 36 px depth-nav icon (drawn with detail="simple").
  nav: {
    root: { r: -10, x: 4, y: 2 },
    head: { r: 12, x: 1, y: 2 },
    body: { sy: 1.04 },
    wingL: { r: 2, sy: 0.92 },
    wingR: { r: 2, sy: 0.92 },
    tail: { r: 10 },
    fish: { o: 0 },
  },
};

export type PoseValues = Record<Rigged, PartTransform>;

export function poseValues(pose: KingfisherPose): PoseValues {
  const out = {} as PoseValues;
  for (const part of RIGGED) out[part] = { ...IDENTITY, ...POSES[pose][part] };
  return out;
}

export function transformOf(part: Rigged, t: PartTransform): string {
  const [cx, cy] = JOINTS[part];
  const a = AXES[part] ?? 0;
  const r = (n: number) => Math.round(n * 1000) / 1000;
  return (
    `translate(${r(t.x + cx)} ${r(t.y + cy)}) rotate(${r(t.r + a)}) ` +
    `scale(${r(t.sx)} ${r(t.sy)}) rotate(${-a}) translate(${-cx} ${-cy})`
  );
}

/** Linear blend of two poses, t in [0, 1]. */
export function mixPoses(a: PoseValues, b: PoseValues, t: number): PoseValues {
  const out = {} as PoseValues;
  for (const part of RIGGED) {
    const p = a[part];
    const q = b[part];
    out[part] = {
      r: p.r + (q.r - p.r) * t,
      x: p.x + (q.x - p.x) * t,
      y: p.y + (q.y - p.y) * t,
      sx: p.sx + (q.sx - p.sx) * t,
      sy: p.sy + (q.sy - p.sy) * t,
      o: p.o + (q.o - p.o) * t,
    };
  }
  return out;
}
