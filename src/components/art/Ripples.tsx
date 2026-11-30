import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { useReducedMotion } from "../../lib/useReducedMotion";
import { runWhileVisible } from "./artLoops";
import { BANDS } from "./lakeLayout";

/** Concentric ripples spreading on the water surface (DESIGN.md 4.4, 5.5). */
const SPOTS = [
  { x: 210, delay: 0 },
  { x: 640, delay: 1.6 },
  { x: 1010, delay: 0.8 },
  { x: 1320, delay: 2.4 },
];

export function Ripples() {
  const ref = useRef<SVGGElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const g = ref.current;
      if (!g || reduced) return;
      const rings = g.querySelectorAll<SVGEllipseElement>("[data-ring]");
      const loops = [...rings].map((ring) =>
        gsap.fromTo(
          ring,
          { attr: { rx: 6, ry: 1.4 }, opacity: 0.55 },
          {
            attr: { rx: 70, ry: 9 },
            opacity: 0,
            duration: 4.2,
            ease: "sine.out",
            repeat: -1,
            delay: Number(ring.dataset.delay),
          },
        ),
      );
      return runWhileVisible(g, loops);
    },
    { dependencies: [reduced], scope: ref },
  );

  const y = BANDS.skyEnd + 10;
  return (
    <g ref={ref} aria-hidden>
      {SPOTS.flatMap(({ x, delay }) =>
        [0, 1.4].map((offset) => (
          <ellipse
            key={`${x}-${offset}`}
            data-ring
            data-delay={delay + offset}
            cx={x}
            cy={y}
            rx={reduced ? 30 + offset * 20 : 6}
            ry={reduced ? 4 + offset * 2 : 1.4}
            fill="none"
            stroke="#9FD6E4"
            strokeWidth="1"
            opacity={reduced ? 0.25 : 0}
          />
        )),
      )}
    </g>
  );
}
