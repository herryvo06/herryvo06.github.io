import { isStale } from "../lib/streaks";
import { parseGithubData, type GithubData } from "./schema";

/**
 * What the Activity section and the Tackle Box may show (DESIGN.md 8.5, 9.3).
 * - `ok`: real, fresh data.
 * - `sample`: the committed placeholder, only in dev, with a visible badge.
 * - `refreshing`: file missing, invalid, stale (> 7 days) or sample data in production.
 */
export type ActivityState =
  | { status: "ok"; data: GithubData }
  | { status: "sample"; data: GithubData }
  | { status: "refreshing" };

export function resolveActivity(raw: unknown, now: Date, isDev: boolean): ActivityState {
  if (raw === undefined || raw === null) return { status: "refreshing" };
  let data: GithubData;
  try {
    data = parseGithubData(raw);
  } catch {
    return { status: "refreshing" };
  }
  if (data.sample) return isDev ? { status: "sample", data } : { status: "refreshing" };
  if (isStale(data.generatedAt, now)) return { status: "refreshing" };
  return { status: "ok", data };
}
