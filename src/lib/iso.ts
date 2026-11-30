import type { DayCount } from "../data/schema";
import { weekdayOf } from "./streaks";

/** Geometry for the isometric contribution calendar (DESIGN.md 8.5). */

export interface Cell {
  date: string;
  count: number;
  /** Week column, 0-based; weeks start on Sunday. */
  week: number;
  /** Weekday row, Sunday = 0. */
  day: number;
  index: number;
}

/** Lays the days out on a 7-row grid; the first column may be a partial week. */
export function layoutCells(calendar: DayCount[]): Cell[] {
  if (calendar.length === 0) return [];
  const offset = weekdayOf(calendar[0].date);
  return calendar.map((d, index) => ({
    ...d,
    week: Math.floor((index + offset) / 7),
    day: (index + offset) % 7,
    index,
  }));
}

/** The cap for block height and colour: the 95th percentile of non-empty days (at least 1). */
export function capFor(calendar: DayCount[]): number {
  const counts = calendar
    .map((d) => d.count)
    .filter((c) => c > 0)
    .sort((a, b) => a - b);
  if (counts.length === 0) return 1;
  const i = Math.min(counts.length - 1, Math.ceil(0.95 * counts.length) - 1);
  return Math.max(1, counts[i]);
}

/** Colour bucket 0 (empty) to 3 (top): empty, surface, kingfisher blue, kingfisher orange. */
export function levelOf(count: number, cap: number): 0 | 1 | 2 | 3 {
  if (count <= 0) return 0;
  const r = Math.min(count, cap) / cap;
  return r <= 1 / 3 ? 1 : r <= 2 / 3 ? 2 : 3;
}

/** Log-ish block height in px: a thin slab for empty days, up to `maxH` at the cap. */
export function heightOf(count: number, cap: number, maxH = 44): number {
  if (count <= 0) return 1.5;
  return 3 + (maxH - 3) * (Math.log1p(Math.min(count, cap)) / Math.log1p(cap));
}

/** Isometric projection of a grid cell to screen units (one cell = `size` wide edge). */
export function project(week: number, day: number, size: number) {
  const hw = size * Math.cos(Math.PI / 6);
  const hh = size * Math.sin(Math.PI / 6);
  return { x: (week - day) * hw, y: (week + day) * hh, hw, hh };
}
