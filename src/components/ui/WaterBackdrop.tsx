import { useEffect, useRef } from "react";
import { useReducedMotion } from "../../lib/useReducedMotion";

/**
 * Scroll-scrubbed water (DESIGN.md 6.4): one tall gradient, sky → surface → bronze → silver →
 * gold, whose position follows scroll so the water darkens as you descend.
 * Under reduced motion it renders nothing and the static page gradient from global.css stays.
 */
export default function WaterBackdrop() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      ref.current?.style.setProperty("--dive", String(p));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  if (reduced) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 will-change-[background-position] max-lg:hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--sky-top) 0%, var(--sky-bottom) 7%, var(--surface) 15%, var(--water-bronze) 32%, var(--water-silver) 58%, var(--water-gold) 84%, var(--water-gold) 100%)",
        backgroundSize: "100% 600%",
        backgroundPositionY: "calc(var(--dive, 0) * 100%)",
      }}
    />
  );
}
