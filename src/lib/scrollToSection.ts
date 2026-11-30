import { gsap } from "./gsap";

/**
 * Jump to a section: 0.8 s tween (DESIGN.md 6.5), instant under reduced motion (6.1).
 * Also moves keyboard focus to the target so screen-reader and keyboard users land there.
 */
export function scrollToSection(id: string, reduced: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  const focusTarget = () => {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  };
  if (history.replaceState) history.replaceState(null, "", `#${id}`);
  if (reduced) {
    el.scrollIntoView({ behavior: "auto" });
    focusTarget();
    return;
  }
  const root = document.documentElement;
  root.style.scrollBehavior = "auto";
  gsap.to(window, {
    duration: 0.8,
    ease: "power2.inOut",
    scrollTo: { y: el, autoKill: true },
    onComplete: () => {
      root.style.scrollBehavior = "";
      focusTarget();
    },
    onInterrupt: () => {
      root.style.scrollBehavior = "";
    },
  });
}
