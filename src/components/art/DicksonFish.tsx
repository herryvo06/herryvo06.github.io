import { useId, useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { useReducedMotion } from "../../lib/useReducedMotion";
import { runWhileVisible } from "./artLoops";
import { FISH_PALETTES, Fish, type FishProps } from "./Fish";

/**
 * The Dickson golden fish (DESIGN.md 5.3, 8.8): the rarest fish in the lake. Golden anatomy,
 * a faint phi pattern on the scales (sunflower spiral at the golden angle 360°/phi²),
 * a stronger glow and a trail of tiny light particles.
 */

const PHI = (1 + Math.sqrt(5)) / 2;
const GOLDEN_ANGLE = (2 * Math.PI) / (PHI * PHI);

/** Phyllotaxis points centred on the body; the scale pattern is the golden ratio itself. */
const PHI_DOTS: [number, number, number][] = Array.from({ length: 150 }, (_, n) => {
  const r = 2.05 * Math.sqrt(n + 1);
  const a = n * GOLDEN_ANGLE;
  return [66 + r * Math.cos(a) * 1.5, 29.6 + r * Math.sin(a) * 0.62, 0.32 + n / 900];
});

/** Golden spiral on the flank: a log spiral whose radius grows by phi every quarter turn. */
const GOLDEN_SPIRAL = (() => {
  const b = Math.log(PHI) / (Math.PI / 2);
  const pts: string[] = [];
  for (let t = -4 * Math.PI; t <= 0.02; t += Math.PI / 24) {
    const r = 8.6 * Math.exp(b * t);
    pts.push(`${(70 + r * Math.cos(t)).toFixed(2)} ${(29 - r * Math.sin(t)).toFixed(2)}`);
  }
  return `M${pts.join(" L")}`;
})();

const TRAIL = Array.from({ length: 9 }, (_, i) => ({
  x: 18 - i * 6.4,
  y: 30 + Math.sin(i * 1.7) * 3.2,
  r: 1.3 - i * 0.1,
  o: 0.9 - i * 0.09,
}));

export function DicksonFish({
  swimming = true,
  ...props
}: Omit<FishProps, "palette" | "behind" | "overlay" | "species">) {
  const uid = useId().replace(/:/g, "");
  const wrap = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = wrap.current;
      if (!el || !swimming || reduced) return;
      const dots = el.querySelectorAll<SVGCircleElement>("[data-trail]");
      const loops = [...dots].map((dot, i) =>
        gsap.fromTo(
          dot,
          { attr: { cx: 20, cy: 30 }, opacity: 0.95 },
          {
            attr: { cx: () => -40 - Math.random() * 16, cy: () => 30 + (Math.random() - 0.5) * 14 },
            opacity: 0,
            duration: 2.4,
            ease: "sine.out",
            repeat: -1,
            repeatRefresh: true,
            delay: (i * 2.4) / dots.length,
          },
        ),
      );
      return runWhileVisible(el, loops);
    },
    { dependencies: [swimming, reduced], scope: wrap },
  );

  return (
    <span ref={wrap} className="contents">
      <Fish
        species="slim"
        palette={FISH_PALETTES.gold}
        swimming={swimming}
        speed={1.15}
        behind={
          <>
            <defs>
              <radialGradient id={`dk-${uid}-halo`}>
                <stop offset="0" stopColor="#FFC94A" stopOpacity="0.45" />
                <stop offset="0.5" stopColor="#FFC94A" stopOpacity="0.18" />
                <stop offset="1" stopColor="#FFC94A" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={`dk-${uid}-core`}>
                <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.75" />
                <stop offset="0.6" stopColor="#FFC94A" stopOpacity="0.22" />
                <stop offset="1" stopColor="#FFC94A" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="62" cy="30" rx="62" ry="30" fill={`url(#dk-${uid}-halo)`} />
            <ellipse cx="64" cy="30" rx="52" ry="22" fill={`url(#dk-${uid}-core)`} />
            <g fill="#FFF3C4">
              {TRAIL.map((p, i) => (
                <circle key={i} data-trail cx={p.x} cy={p.y} r={p.r} opacity={p.o} />
              ))}
            </g>
          </>
        }
        overlay={
          <>
            <g fill="#FFFBEA" opacity="0.28">
              {PHI_DOTS.map(([x, y, r], i) => (
                <circle key={i} cx={x.toFixed(2)} cy={y.toFixed(2)} r={(r * 0.8).toFixed(2)} />
              ))}
            </g>
            <path
              d={GOLDEN_SPIRAL}
              fill="none"
              stroke="#FFF7D6"
              strokeOpacity="0.7"
              strokeWidth="0.55"
              strokeLinecap="round"
            />
          </>
        }
        {...props}
      />
    </span>
  );
}
