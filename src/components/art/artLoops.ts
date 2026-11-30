/** Anything with GSAP-style pause control (tweens and timelines). */
type Pausable = { paused(value: boolean): unknown };

/**
 * Runs idle loops only while `el` is on screen and the tab is visible (DESIGN.md 6.1).
 * Returns a cleanup function for useGSAP.
 */
export function runWhileVisible(el: Element, loops: Pausable[]): () => void {
  let onScreen = true;
  const sync = () => {
    const run = onScreen && document.visibilityState !== "hidden";
    for (const loop of loops) loop.paused(!run);
  };
  document.addEventListener("visibilitychange", sync);
  const io =
    typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(([entry]) => {
          onScreen = entry.isIntersecting;
          sync();
        });
  io?.observe(el);
  return () => {
    document.removeEventListener("visibilitychange", sync);
    io?.disconnect();
  };
}
