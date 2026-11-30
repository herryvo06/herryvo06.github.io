import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { useReducedMotion } from "../../lib/useReducedMotion";
import { runWhileVisible } from "./artLoops";
import { BANDS, LAKE } from "./lakeLayout";
import { seeded } from "./seeded";

/** Slow-rising bubbles in the upper water and plankton glowing faintly in Gold; 36 in total (max 40). */
const rand = seeded(42);
const BUBBLES = Array.from({ length: 22 }, () => ({
  x: 60 + rand() * (LAKE.width - 120),
  y: BANDS.surfaceEnd + 40 + rand() * (BANDS.silverEnd - BANDS.surfaceEnd - 40),
  r: 1 + rand() * 1.8,
  rise: 60 + rand() * 120,
  duration: 6 + rand() * 6,
  delay: rand() * 6,
}));
const PLANKTON = Array.from({ length: 14 }, () => ({
  x: 40 + rand() * (LAKE.width - 80),
  y: BANDS.silverEnd + 20 + rand() * (BANDS.bottom - BANDS.silverEnd - 50),
  r: 0.9 + rand() * 1.2,
  duration: 2.4 + rand() * 3,
  delay: rand() * 3,
}));

export function Particles() {
  const ref = useRef<SVGGElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const g = ref.current;
      if (!g || reduced) return;
      const bubbles = [...g.querySelectorAll<SVGCircleElement>("[data-bubble]")].map((el, i) => {
        const b = BUBBLES[i];
        return gsap.fromTo(
          el,
          { attr: { cy: b.y }, opacity: 0 },
          {
            keyframes: [
              { opacity: 0.6, duration: b.duration * 0.2 },
              { opacity: 0, duration: b.duration * 0.8 },
            ],
            attr: { cy: b.y - b.rise },
            duration: b.duration,
            ease: "none",
            repeat: -1,
            delay: b.delay,
          },
        );
      });
      const plankton = [...g.querySelectorAll("[data-plankton]")].map((el, i) =>
        gsap.to(el, {
          opacity: 0.85,
          duration: PLANKTON[i].duration,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: PLANKTON[i].delay,
        }),
      );
      return runWhileVisible(g, [...bubbles, ...plankton]);
    },
    { dependencies: [reduced], scope: ref },
  );

  return (
    <g ref={ref} aria-hidden>
      {BUBBLES.map((b, i) => (
        <circle
          key={`b${i}`}
          data-bubble
          cx={b.x.toFixed(1)}
          cy={b.y.toFixed(1)}
          r={b.r.toFixed(2)}
          fill="none"
          stroke="#BDEBF6"
          strokeWidth="0.7"
          opacity={reduced ? 0.3 : 0}
        />
      ))}
      {PLANKTON.map((p, i) => (
        <g key={`p${i}`} data-plankton opacity="0.2">
          <circle
            cx={p.x.toFixed(1)}
            cy={p.y.toFixed(1)}
            r={(p.r * 4).toFixed(2)}
            fill="#FFC94A"
            opacity="0.12"
          />
          <circle cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r.toFixed(2)} fill="#FFE39A" />
        </g>
      ))}
    </g>
  );
}
