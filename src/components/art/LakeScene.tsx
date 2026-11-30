import { useId, useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { useReducedMotion } from "../../lib/useReducedMotion";
import { runWhileVisible } from "./artLoops";
import { CONSTELLATION_ARCS, ROOT_POINTS } from "./dicksonPath";
import { BANDS, CONSTELLATION, LAKE, LAYER_LABELS } from "./lakeLayout";
import { LightShafts } from "./LightShafts";
import { Particles } from "./Particles";
import { Ripples } from "./Ripples";
import { seeded } from "./seeded";

/**
 * The night lake in cross-section (DESIGN.md 4.1, 4.4, 5.5): sky with stars and a soft moon,
 * treeline on the horizon, the water surface and the Bronze / Silver / Gold layers with labels,
 * the lake bed with stones and the Dickson constellation. Drawn as a group in the 1440 × 900 space.
 */

const MOON = { x: 1214, y: 116, r: 24 };

const rand = seeded(7);
const STARS = Array.from({ length: 46 }, () => {
  const x = rand() * LAKE.width;
  const y = rand() * (BANDS.skyEnd - 90);
  return { x, y, r: 0.5 + rand() * 1.1, o: 0.35 + rand() * 0.55, twinkle: rand() < 0.35 };
}).filter((s) => Math.hypot(s.x - MOON.x, s.y - MOON.y) > 70);

/** Treeline silhouette along the horizon: overlapping rounded crowns with a few spires. */
const TREELINE = (() => {
  const r = seeded(11);
  const base = BANDS.skyEnd;
  let d = `M0 ${base} L0 ${base - 20}`;
  let x = 0;
  let y = base - 20;
  while (x < LAKE.width) {
    // Taller woods at both ends frame the open water in the middle.
    const edge = x < 280 || x > 1080 ? 1 : 0.55;
    const w = 10 + r() * 22;
    const h = (10 + r() * 22) * edge;
    const nextY = base - 14 - r() * 12 * edge;
    if (r() < 0.16) {
      d += ` L${(x + w * 0.5).toFixed(1)} ${(base - 18 - h * 1.6).toFixed(1)} L${(x + w).toFixed(1)} ${nextY.toFixed(1)}`;
    } else {
      d += ` C${(x + w * 0.1).toFixed(1)} ${(y - h).toFixed(1)} ${(x + w * 0.9).toFixed(1)} ${(nextY - h).toFixed(1)} ${(x + w).toFixed(1)} ${nextY.toFixed(1)}`;
    }
    x += w;
    y = nextY;
  }
  return `${d} L${LAKE.width} ${base} Z`;
})();

/** Reeds at the water's edge, left and right. */
const REEDS = (() => {
  const r = seeded(23);
  const out: string[] = [];
  for (const [from, to] of [
    [8, 190],
    [1300, 1436],
  ]) {
    for (let x = from; x < to; x += 7 + r() * 9) {
      const h = 22 + r() * 46;
      const lean = (r() - 0.5) * 16;
      out.push(
        `M${x.toFixed(1)} ${BANDS.skyEnd + 4} Q${(x + lean * 0.4).toFixed(1)} ${(BANDS.skyEnd - h * 0.6).toFixed(1)} ${(x + lean).toFixed(1)} ${(BANDS.skyEnd - h).toFixed(1)}`,
      );
    }
  }
  return out;
})();

const STONES = (() => {
  const r = seeded(31);
  return Array.from({ length: 16 }, () => ({
    x: r() * LAKE.width,
    y: BANDS.bottom - 8 - r() * 16,
    rx: 14 + r() * 34,
    ry: 6 + r() * 10,
  }));
})();

export function LakeScene() {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `lake-${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const ref = useRef<SVGGElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const g = ref.current;
      if (!g || reduced) return;
      const loops = [...g.querySelectorAll("[data-twinkle]")].map((star, i) =>
        gsap.to(star, {
          opacity: 0.15,
          duration: 1.4 + (i % 5) * 0.5,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: (i % 7) * 0.4,
        }),
      );
      return runWhileVisible(g, loops);
    },
    { dependencies: [reduced], scope: ref },
  );

  const { axisY } = CONSTELLATION;
  const first = ROOT_POINTS[0];
  const last = ROOT_POINTS[ROOT_POINTS.length - 1];

  return (
    <g ref={ref} aria-hidden>
      <defs>
        <linearGradient
          id={id("sky")}
          x1="0"
          y1="0"
          x2="0"
          y2={BANDS.skyEnd}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#070D1C" />
          <stop offset="0.75" stopColor="#0C1A30" />
          <stop offset="1" stopColor="#0F2238" />
        </linearGradient>
        <radialGradient id={id("moon-halo")}>
          <stop offset="0" stopColor="#DCEBFF" stopOpacity="0.28" />
          <stop offset="0.35" stopColor="#9FC2E8" stopOpacity="0.1" />
          <stop offset="1" stopColor="#9FC2E8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("moon")} cx="0.42" cy="0.38" r="0.7">
          <stop offset="0" stopColor="#FBFAF2" />
          <stop offset="1" stopColor="#D9DCCF" />
        </radialGradient>
        <radialGradient id={id("horizon")} cx="0.5" cy="1" r="0.6">
          <stop offset="0" stopColor="#1D4766" stopOpacity="0.55" />
          <stop offset="1" stopColor="#1D4766" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id={id("water")}
          x1="0"
          y1={BANDS.skyEnd}
          x2="0"
          y2={BANDS.bottom}
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#16455A" />
          <stop offset="0.12" stopColor="#0E5566" />
          <stop offset="0.36" stopColor="#0C4560" />
          <stop offset="0.5" stopColor="#0A2D4A" />
          <stop offset="0.72" stopColor="#071A30" />
          <stop offset="0.86" stopColor="#040A16" />
          <stop offset="1" stopColor="#03070F" />
        </linearGradient>
        <linearGradient id={id("reflection")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E6F2FF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#E6F2FF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("star-glow")}>
          <stop offset="0" stopColor="#FFC94A" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFC94A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("bed")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A1424" stopOpacity="0" />
          <stop offset="1" stopColor="#0A1424" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width={LAKE.width} height={BANDS.skyEnd} fill={url("sky")} />
      <rect y={BANDS.skyEnd - 220} width={LAKE.width} height={220} fill={url("horizon")} />
      {STARS.map((s, i) => (
        <circle
          key={i}
          data-twinkle={s.twinkle ? "" : undefined}
          cx={s.x.toFixed(1)}
          cy={s.y.toFixed(1)}
          r={s.r.toFixed(2)}
          fill="#EAF3F8"
          opacity={s.o.toFixed(2)}
        />
      ))}
      <circle cx={MOON.x} cy={MOON.y} r={190} fill={url("moon-halo")} />
      <circle cx={MOON.x} cy={MOON.y} r={MOON.r} fill={url("moon")} />
      <circle cx={MOON.x - 7} cy={MOON.y + 5} r={5} fill="#C9CCBF" opacity="0.35" />
      <circle cx={MOON.x + 8} cy={MOON.y - 7} r={3} fill="#C9CCBF" opacity="0.3" />

      {/* Horizon */}
      <path d={TREELINE} fill="#081527" />
      <g fill="none" stroke="#0A1A2E" strokeWidth="1.6" strokeLinecap="round">
        {REEDS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>

      {/* Water and its layers */}
      <rect
        y={BANDS.skyEnd}
        width={LAKE.width}
        height={BANDS.bottom - BANDS.skyEnd}
        fill={url("water")}
      />
      <LightShafts />
      {/* Moon reflection: a broken streak on the surface band. */}
      <g fill={url("reflection")}>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={MOON.x - 30 + (i % 2) * 8 - i * 2}
            y={BANDS.skyEnd + 4 + i * 7}
            width={60 - i * 9}
            height={2.2}
            rx={1.1}
            opacity={0.8 - i * 0.14}
          />
        ))}
      </g>
      <path
        d={`M0 ${BANDS.skyEnd} C360 ${BANDS.skyEnd - 3} 720 ${BANDS.skyEnd + 3} 1080 ${BANDS.skyEnd - 2} S1440 ${BANDS.skyEnd + 1} 1440 ${BANDS.skyEnd}`}
        fill="none"
        stroke="#8FD0E0"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <Ripples />

      {LAYER_LABELS.map((layer) => (
        <g key={layer.id} data-layer={layer.id}>
          <line
            x1={0}
            x2={LAKE.width}
            y1={layer.y}
            y2={layer.y}
            stroke={layer.color}
            strokeOpacity="0.16"
            strokeDasharray="2 6"
          />
          <text
            data-layer-label={layer.id}
            x={48}
            y={layer.y + 22}
            fill={layer.color}
            fillOpacity="0.75"
            className="font-mono"
            fontSize="13"
            letterSpacing="2"
          >
            {layer.label}
          </text>
        </g>
      ))}

      <Particles />

      {/* Lake bed */}
      <rect y={BANDS.bottom - 60} width={LAKE.width} height={60} fill={url("bed")} />
      {STONES.map((s, i) => (
        <g key={i}>
          <ellipse
            cx={s.x.toFixed(1)}
            cy={s.y.toFixed(1)}
            rx={s.rx.toFixed(1)}
            ry={s.ry.toFixed(1)}
            fill="#0B1729"
          />
          <ellipse
            cx={(s.x - s.rx * 0.15).toFixed(1)}
            cy={(s.y - s.ry * 0.45).toFixed(1)}
            rx={(s.rx * 0.6).toFixed(1)}
            ry={(s.ry * 0.25).toFixed(1)}
            fill="#1A2E48"
            opacity="0.6"
          />
        </g>
      ))}

      {/* Dickson constellation: the roots ±phi, ±1/phi; reciprocal pairs joined by arcs. */}
      <g data-constellation>
        <line
          x1={first.x - 40}
          x2={last.x + 40}
          y1={axisY}
          y2={axisY}
          stroke="#FFC94A"
          strokeOpacity="0.14"
          strokeDasharray="1 5"
        />
        <path
          d={CONSTELLATION_ARCS.positive}
          fill="none"
          stroke="#FFC94A"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <path
          d={CONSTELLATION_ARCS.negative}
          fill="none"
          stroke="#FFC94A"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        {ROOT_POINTS.map((p) => (
          <g key={p.x}>
            <circle cx={p.x} cy={p.y} r={16} fill={url("star-glow")} />
            <circle cx={p.x} cy={p.y} r={2.6} fill="#FFE7A6" />
          </g>
        ))}
      </g>
    </g>
  );
}
