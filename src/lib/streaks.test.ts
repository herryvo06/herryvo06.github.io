import type { DayCount } from "../data/schema";
import { capFor, heightOf, layoutCells, levelOf, project } from "./iso";
import {
  activeDays,
  computeStreaks,
  formatDate,
  formatRange,
  isStale,
  relativeTime,
  weekdayOf,
  weekdayTotals,
} from "./streaks";

/** Builds a calendar starting 2026-01-01 from a list of counts. */
function cal(counts: number[]): DayCount[] {
  return counts.map((count, i) => ({
    date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10),
    count,
  }));
}

describe("streak display", () => {
  it("finds the current and longest streaks with their ranges", () => {
    const { current, longest } = computeStreaks(cal([0, 1, 1, 1, 0, 2, 2, 0, 3, 3]));
    expect(longest).toEqual({ days: 3, start: "2026-01-02", end: "2026-01-04" });
    expect(current).toEqual({ days: 2, start: "2026-01-09", end: "2026-01-10" });
  });

  it("keeps the current streak alive when the last day is still empty", () => {
    const { current } = computeStreaks(cal([0, 1, 1, 0]));
    expect(current).toEqual({ days: 2, start: "2026-01-02", end: "2026-01-03" });
  });

  it("returns zero streaks with null ranges when nothing happened", () => {
    const none = { days: 0, start: null, end: null };
    expect(computeStreaks(cal([0, 0, 0]))).toEqual({ current: none, longest: none });
    expect(computeStreaks([])).toEqual({ current: none, longest: none });
  });

  it("formats ranges for the stat cards", () => {
    expect(formatRange("2026-03-03", "2026-03-09")).toBe("Mar 3 – Mar 9");
    expect(formatRange("2026-03-03", "2026-03-03")).toBe("Mar 3");
    expect(formatRange(null, null)).toBe("");
  });

  it("counts active days against the days in range", () => {
    expect(activeDays(cal([0, 1, 2, 0, 5]))).toEqual({ active: 3, total: 5 });
  });
});

describe("date range and weekday helpers", () => {
  it("formats dates as in the tooltip", () => {
    expect(formatDate("2026-03-14")).toBe("Mar 14, 2026");
    expect(formatDate("2026-01-01")).toBe("Jan 1, 2026");
  });

  it("knows Jan 1, 2026 is a Thursday (Sunday = 0)", () => {
    expect(weekdayOf("2026-01-01")).toBe(4);
    expect(weekdayTotals(cal([1, 2, 3]))).toEqual([0, 0, 0, 0, 1, 2, 3]);
  });
});

describe("stale and relative time", () => {
  const gen = "2026-11-30T06:00:00Z";
  it("is stale only after more than 7 days", () => {
    expect(isStale(gen, new Date("2026-12-07T06:00:00Z"))).toBe(false);
    expect(isStale(gen, new Date("2026-12-07T06:00:01Z"))).toBe(true);
    expect(isStale("nonsense", new Date())).toBe(true);
  });

  it("describes the age coarsely", () => {
    const at = (iso: string) => relativeTime(gen, new Date(iso));
    expect(at("2026-11-30T06:00:20Z")).toEqual({ unit: "now" });
    expect(at("2026-11-30T06:05:00Z")).toEqual({ unit: "minute", n: 5 });
    expect(at("2026-11-30T09:30:00Z")).toEqual({ unit: "hour", n: 3 });
    expect(at("2026-12-03T06:00:00Z")).toEqual({ unit: "day", n: 3 });
  });
});

describe("isometric calendar geometry", () => {
  it("places days on a Sunday-first 7-row grid", () => {
    const cells = layoutCells(cal(new Array(10).fill(1)));
    expect(cells[0]).toMatchObject({ week: 0, day: 4 });
    expect(cells[3]).toMatchObject({ week: 1, day: 0 });
    expect(cells.every((c) => c.day >= 0 && c.day < 7)).toBe(true);
  });

  it("caps heights and colour at the 95th percentile", () => {
    const counts = [...new Array(19).fill(2), 100];
    const cap = capFor(cal(counts));
    expect(cap).toBe(2);
    expect(heightOf(100, cap)).toBe(heightOf(2, cap));
    expect(heightOf(0, cap)).toBeLessThan(heightOf(1, cap));
    expect(heightOf(1, 20)).toBeLessThan(heightOf(10, 20));
    expect([0, 1, 10, 15, 20].map((c) => levelOf(c, 20))).toEqual([0, 1, 2, 3, 3]);
  });

  it("projects the grid isometrically", () => {
    const p = project(3, 1, 10);
    expect(p.x).toBeCloseTo(2 * 10 * Math.cos(Math.PI / 6));
    expect(p.y).toBeCloseTo(4 * 5);
  });
});
