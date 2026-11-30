import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "../../lib/useReducedMotion";

/** Fade + 24 px rise, once, when scrolled into view; stagger with `index` (60 ms steps, DESIGN.md 6.4). */
export default function Reveal({
  children,
  index = 0,
  className = "",
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const el = ref.current;
    if (!el || seen || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  const shown = seen || reduced;
  return (
    <div
      ref={ref}
      className={`${className} ${
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${reduced ? "" : "transition-[opacity,transform] duration-700 ease-out"}`}
      style={reduced ? undefined : { transitionDelay: shown ? `${index * 60}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
