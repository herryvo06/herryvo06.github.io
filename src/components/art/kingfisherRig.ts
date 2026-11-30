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

export const KINGFISHER_POSES = ["perched"] as const;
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
  fish: [176, 56],
};

const POSES: Record<KingfisherPose, PoseDef> = {
  perched: { fish: { o: 0 } },
};

export type PoseValues = Record<Rigged, PartTransform>;

export function poseValues(pose: KingfisherPose): PoseValues {
  const out = {} as PoseValues;
  for (const part of RIGGED) out[part] = { ...IDENTITY, ...POSES[pose][part] };
  return out;
}

export function transformOf(part: Rigged, t: PartTransform): string {
  const [cx, cy] = JOINTS[part];
  const r = (n: number) => Math.round(n * 1000) / 1000;
  return (
    `translate(${r(t.x + cx)} ${r(t.y + cy)}) rotate(${r(t.r)}) ` +
    `scale(${r(t.sx)} ${r(t.sy)}) translate(${-cx} ${-cy})`
  );
}
