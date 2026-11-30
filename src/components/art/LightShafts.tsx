import { useId, useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { useReducedMotion } from "../../lib/useReducedMotion";
import { runWhileVisible } from "./artLoops";
import { BANDS } from "./lakeLayout";

/** Soft diagonal light shafts from the surface, fading out by the Silver layer (DESIGN.md 4.4). */
const SHAFTS = [
  { x: 300, w: 70, skew: 120 },
  { x: 520, w: 46, skew: 140 },
  { x: 880, w: 90, skew: 110 },
  { x: 1180, w: 54, skew: 130 },
];

export function LightShafts() {
  const uid = useId().replace(/:/g, "");
  const ref = useRef<SVGGElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const g = ref.current;
      if (!g || reduced) return;
      const loops = [...g.querySelectorAll("[data-shaft]")].map((el, i) =>
        gsap.to(el, {
          opacity: 0.45,
          duration: 3 + i * 0.7,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        }),
      );
      return runWhileVisible(g, loops);
    },
    { dependencies: [reduced], scope: ref },
  );

  const top = BANDS.skyEnd;
  const bottom = BANDS.bronzeEnd + 70;
  return (
    <g ref={ref} aria-hidden>
      <defs>
        <linearGradient id={`shaft-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFF3FF" stopOpacity="0.085" />
          <stop offset="0.5" stopColor="#CFF3FF" stopOpacity="0.035" />
          <stop offset="1" stopColor="#CFF3FF" stopOpacity="0" />
        </linearGradient>
        {/* Feathered sides: a horizontal mask so shafts have no hard edges. */}
        <linearGradient id={`shaft-edge-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.3" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="0.7" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id={`shaft-mask-${uid}`} maskContentUnits="objectBoundingBox">
          <rect width="1" height="1" fill={`url(#shaft-edge-${uid})`} />
        </mask>
      </defs>
      {SHAFTS.map(({ x, w, skew }) => (
        <path
          key={x}
          data-shaft
          d={`M${x} ${top} L${x + w} ${top} L${x + w + skew + w * 0.6} ${bottom} L${x + skew - w * 0.4} ${bottom} Z`}
          fill={`url(#shaft-${uid})`}
          mask={`url(#shaft-mask-${uid})`}
          opacity="1"
        />
      ))}
    </g>
  );
}
