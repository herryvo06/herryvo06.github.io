import { useId } from "react";
import dickson from "../../data/dickson.json";
import { seeded } from "./seeded";

/**
 * The lake bed at the bottom of Gold (DESIGN.md 5.5, 8.8): stones, glowing plankton and the
 * Dickson constellation, the roots ±phi and ±1/phi with reciprocal pairs joined by arcs.
 */
const W = 1200;
const H = 170;
const AXIS = 70;
const UNIT = 150;
const ARC = 38;

const roots = [...dickson.roots].sort((a, b) => a - b).map((r) => W / 2 + r * UNIT);
const rand = seeded(53);
const STONES = Array.from({ length: 22 }, () => ({
  x: rand() * W,
  y: H - 10 - rand() * 22,
  rx: 16 + rand() * 40,
  ry: 7 + rand() * 12,
}));
const PLANKTON = Array.from({ length: 16 }, () => ({
  x: rand() * W,
  y: 10 + rand() * 110,
  r: 0.8 + rand() * 1.3,
}));

export function LakeBed({ label, className }: { label?: string; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const [nPhi, nInv, pInv, pPhi] = roots;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      preserveAspectRatio="xMidYMax meet"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`bed-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A1424" stopOpacity="0" />
          <stop offset="1" stopColor="#0A1424" />
        </linearGradient>
        <linearGradient id={`edge-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.12" stopColor="#FFFFFF" />
          <stop offset="0.88" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id={`fade-${uid}`}>
          <rect width={W} height={H} fill={`url(#edge-${uid})`} />
        </mask>
        <radialGradient id={`star-${uid}`}>
          <stop offset="0" stopColor="#FFC94A" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFC94A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g mask={`url(#fade-${uid})`}>
        <rect y={H - 70} width={W} height={70} fill={`url(#bed-${uid})`} />
        {PLANKTON.map((p, i) => (
          <circle
            key={i}
            cx={p.x.toFixed(1)}
            cy={p.y.toFixed(1)}
            r={p.r.toFixed(2)}
            fill="#FFE39A"
            opacity="0.35"
          />
        ))}
        <line
          x1={nPhi - 40}
          x2={pPhi + 40}
          y1={AXIS}
          y2={AXIS}
          stroke="#FFC94A"
          strokeOpacity="0.14"
          strokeDasharray="1 5"
        />
        <path
          d={`M${pInv} ${AXIS} Q ${(pInv + pPhi) / 2} ${AXIS - ARC * 2} ${pPhi} ${AXIS}`}
          fill="none"
          stroke="#FFC94A"
          strokeOpacity="0.32"
        />
        <path
          d={`M${nPhi} ${AXIS} Q ${(nPhi + nInv) / 2} ${AXIS + ARC * 2} ${nInv} ${AXIS}`}
          fill="none"
          stroke="#FFC94A"
          strokeOpacity="0.32"
        />
        {roots.map((x) => (
          <g key={x}>
            <circle cx={x} cy={AXIS} r={14} fill={`url(#star-${uid})`} />
            <circle cx={x} cy={AXIS} r={2.4} fill="#FFE7A6" />
          </g>
        ))}
        {label && (
          <text
            x={W / 2}
            y={AXIS - ARC - 18}
            textAnchor="middle"
            className="font-mono"
            fontSize="13"
            fill="#FFE7A6"
            fillOpacity="0.6"
          >
            {label}
          </text>
        )}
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
      </g>
    </svg>
  );
}
