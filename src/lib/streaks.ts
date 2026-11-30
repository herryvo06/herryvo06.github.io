import type { DayCount, StreakInfo } from "../data/schema";

/** Pure date and streak helpers for the Activity section (DESIGN.md 8.5). All dates are UTC `YYYY-MM-DD`. */

export const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const DAY_MS = 86_400_000;
const utc = (d: string) => Date.parse(`${d}T00:00:00Z`);

function parts(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return { y, m, d };
}

/** `2026-03-14` → `Mar 14, 2026`. */
export function formatDate(date: string): string {
  const { y, m, d } = parts(date);
  return `${MONTH_NAMES[m - 1]} ${d}, ${y}`;
}

/** `2026-03-14` → `Mar 14`. */
export function formatShortDate(date: string): string {
  const { m, d } = parts(date);
  return `${MONTH_NAMES[m - 1]} ${d}`;
}

/** `2026-03` → `Mar`. */
export function formatMonth(month: string): string {
  return MONTH_NAMES[Number(month.split("-")[1]) - 1];
}

/** Streak range such as `Mar 3 – Mar 9`; one day gives `Mar 3`; no streak gives an empty string. */
export function formatRange(start: string | null, end: string | null): string {
  if (!start || !end) return "";
  return start === end
    ? formatShortDate(start)
    : `${formatShortDate(start)} – ${formatShortDate(end)}`;
}

/** Day of the week, Sunday = 0, matching GitHub's calendar columns. */
export function weekdayOf(date: string): number {
  return new Date(utc(date)).getUTCDay();
}

/** The data is stale when `generatedAt` is more than `maxDays` before `now` (or in the unreadable future). */
export function isStale(generatedAt: string, now: Date, maxDays = 7): boolean {
  const t = Date.parse(generatedAt);
  if (Number.isNaN(t)) return true;
  return now.getTime() - t > maxDays * DAY_MS;
}

export type Relative = { unit: "now" } | { unit: "minute" | "hour" | "day"; n: number };

/** Coarse "how long ago" for the refresh label. */
export function relativeTime(generatedAt: string, now: Date): Relative {
  const diff = Math.max(0, now.getTime() - Date.parse(generatedAt));
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return { unit: "now" };
  if (minutes < 60) return { unit: "minute", n: minutes };
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return { unit: "hour", n: hours };
  return { unit: "day", n: Math.floor(hours / 24) };
}

/**
 * Current and longest streaks of days with at least one contribution.
 * Like GitHub, today's empty last day does not break the current streak.
 */
export function computeStreaks(calendar: DayCount[]): { current: StreakInfo; longest: StreakInfo } {
  const none: StreakInfo = { days: 0, start: null, end: null };
  let longest = none;
  let run = 0;
  let runStart = 0;
  calendar.forEach((d, i) => {
    if (d.count > 0) {
      if (run === 0) runStart = i;
      run++;
      if (run > longest.days) {
        longest = { days: run, start: calendar[runStart].date, end: d.date };
      }
    } else run = 0;
  });

  let last = calendar.length - 1;
  if (last >= 0 && calendar[last].count === 0) last--;
  let first = last;
  while (first >= 0 && calendar[first].count > 0) first--;
  first++;
  const current: StreakInfo =
    last >= first && last >= 0
      ? { days: last - first + 1, start: calendar[first].date, end: calendar[last].date }
      : none;
  return { current, longest };
}

/** Contributions per weekday, Sunday first. */
export function weekdayTotals(calendar: DayCount[]): number[] {
  const totals = [0, 0, 0, 0, 0, 0, 0];
  for (const d of calendar) totals[weekdayOf(d.date)] += d.count;
  return totals;
}

/** Days with at least one contribution, and the number of days in the range. */
export function activeDays(calendar: DayCount[]): { active: number; total: number } {
  return { active: calendar.filter((d) => d.count > 0).length, total: calendar.length };
}
