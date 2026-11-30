/**
 * Hero lake cross-section (DESIGN.md 4.1, 5.5, 8.1) in one coordinate space, viewBox 0 0 1440 900.
 * Sky fills the top 45 %; the water below holds the surface band and the three medallion layers.
 */
import type { RodShape } from "./rodGeometry";

export const LAKE = { width: 1440, height: 900 } as const;

export const BANDS = {
  skyEnd: 405,
  surfaceEnd: 445,
  bronzeEnd: 590,
  silverEnd: 740,
  bottom: 900,
} as const;

/** Layer boundaries, labelled at the left edge (DESIGN.md 4.4). */
export const LAYER_LABELS = [
  { id: "bronze", label: "BRONZE", y: BANDS.surfaceEnd, color: "#C9844A" },
  { id: "silver", label: "SILVER", y: BANDS.bronzeEnd, color: "#C7D1DB" },
  { id: "gold", label: "GOLD", y: BANDS.silverEnd, color: "#F2C14E" },
] as const;

/** The hero rod: low and flat along the waterline so the text block sits above it. */
export const HERO_ROD: RodShape = {
  butt: { x: -40, y: 436 },
  tip: { x: 1092, y: 318 },
  control: { x: 560, y: 326 },
  widthButt: 15,
  widthTip: 2.4,
  droop: { tipX: -36, tipY: 96, controlY: 34 },
};
export const HERO_PERCH_T = 0.7;

/** Hero kingfisher size (DESIGN.md 5.2: 220–280 px wide). */
export const HERO_KINGFISHER = { width: 270, height: 202.5 } as const;

/** Where the lure rests at the end of the intro, and the golden fish it stops in front of. */
export const LURE_REST = { x: 1092, y: 792 } as const;
export const GOLDEN_FISH_REST = { x: 1150, y: 760, width: 150 } as const;

/** Dickson constellation in the Gold band (DESIGN.md 8.8). */
export const CONSTELLATION = { cx: 420, axisY: 820, unit: 168, arc: 46 } as const;

/** The lure stays inside the water. */
export const LURE_BOUNDS = {
  minX: 40,
  maxX: 1400,
  minY: BANDS.surfaceEnd + 16,
  maxY: 872,
} as const;
