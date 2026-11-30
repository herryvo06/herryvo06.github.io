import type { ActivityState } from "../data/activityState";
import type { Catch } from "../data/schema";

const MAX_CATCHES = 6;

/** Answered questions, newest first, at most six (DESIGN.md 8.7). Only real, fresh data counts. */
export function pickCatches(state: ActivityState): Catch[] {
  if (state.status !== "ok") return [];
  return [...state.data.tackleBox.catches]
    .sort((a, b) => Date.parse(b.answeredAt) - Date.parse(a.answeredAt))
    .slice(0, MAX_CATCHES);
}
