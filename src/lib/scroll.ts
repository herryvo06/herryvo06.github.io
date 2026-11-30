/** Pure helpers behind the depth nav and the scroll-scrubbed water (DESIGN.md 6.4, 6.5, 7.1). */

export type NavPose = "perched" | "swim" | "holding";

/** Index of the last section whose top is at or above `scrollY + offset`. */
export function pickActive(tops: number[], scrollY: number, offset: number): number {
  let active = 0;
  for (let i = 0; i < tops.length; i++) {
    if (tops[i] <= scrollY + offset) active = i;
  }
  return active;
}

/**
 * Fractional section index for a scroll position: exactly `i` when section `i`'s top is at the
 * viewport top, linear in between. Clamped to [0, tops.length - 1].
 */
export function fractionalIndex(tops: number[], scrollY: number): number {
  const last = tops.length - 1;
  if (last <= 0) return 0;
  if (scrollY <= tops[0]) return 0;
  if (scrollY >= tops[last]) return last;
  for (let i = 0; i < last; i++) {
    if (scrollY < tops[i + 1]) {
      const span = tops[i + 1] - tops[i];
      return span <= 0 ? i : i + (scrollY - tops[i]) / span;
    }
  }
  return last;
}

/**
 * Vertical position of the nav icon along the line, 0 (top) to 1 (bottom).
 * Down the line while diving; the last step (Contact) rises back to the surface (DESIGN.md 6.5).
 */
export function iconPosition(frac: number, count: number): number {
  const last = count - 1;
  if (last <= 0) return 0;
  const f = Math.min(Math.max(frac, 0), last);
  if (f <= last - 1) return f / last;
  const t = f - (last - 1);
  return ((last - 1) / last) * (1 - t);
}

/** Pose by layer: surface and Contact perched, Gold holding, everything between swimming (6.5). */
export function poseFor(frac: number, count: number): NavPose {
  const last = count - 1;
  if (frac < 0.5 || frac >= last - 0.5) return "perched";
  if (frac >= last - 1.5) return "holding";
  return "swim";
}
