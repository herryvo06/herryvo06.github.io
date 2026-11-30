import { useEffect, useSyncExternalStore } from "react";
import { site } from "../content/site";
import { fractionalIndex, pickActive } from "./scroll";

/**
 * One shared scroll listener for every depth-aware widget (nav, mobile bar, persistent UI).
 * Section tops are measured on resize and load; per-frame work is two cheap loops.
 */
const ids = site.nav.map((n) => n.id);
const listeners = new Set<() => void>();

let tops: number[] = [];
let frac = 0;
let active = 0;
let raf = 0;
let attached = false;

function measure() {
  tops = [];
  for (const id of ids) {
    const el = document.getElementById(id);
    const prev = tops[tops.length - 1];
    tops.push(el ? el.getBoundingClientRect().top + window.scrollY : (prev ?? 0));
  }
}

function update() {
  raf = 0;
  const y = window.scrollY;
  frac = fractionalIndex(tops, y);
  active = pickActive(tops, y, window.innerHeight * 0.4);
  listeners.forEach((l) => l());
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(update);
}

function onResize() {
  measure();
  schedule();
}

function attach() {
  attached = true;
  measure();
  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("load", onResize);
}

function detach() {
  attached = false;
  window.removeEventListener("scroll", schedule);
  window.removeEventListener("resize", onResize);
  window.removeEventListener("load", onResize);
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!attached) attach();
  // Content below may have mounted after the first measurement.
  onResize();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) detach();
  };
}

/** Index (into `site.nav`) of the section the visitor is in. */
export function useActiveIndex(): number {
  return useSyncExternalStore(
    subscribe,
    () => active,
    () => 0,
  );
}

/** Calls `onFrame` with the fractional section index on every scroll frame (no re-render). */
export function useScrollFrac(onFrame: (frac: number) => void) {
  useEffect(() => {
    const run = () => onFrame(frac);
    const unsubscribe = subscribe(run);
    run();
    return unsubscribe;
  }, [onFrame]);
}
