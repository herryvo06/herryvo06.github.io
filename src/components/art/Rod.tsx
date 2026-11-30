import { useId } from "react";
import {
  DEFAULT_ROD,
  ROD_GUIDES,
  ROD_NODES,
  ROD_VIEWBOX,
  rodHighlight,
  rodOutline,
  rodPoint,
  rodTip,
  rodWidth,
  type RodShape,
} from "./rodGeometry";

/**
 * Bamboo-style rod reaching in from the left edge (DESIGN.md 5.4). `bend` loads the rod
 * (0 resting, 1 a fish on the line); use rodPoint/rodTip to attach the line or the kingfisher.
 */
export function Rod({ bend = 0, className }: { bend?: number; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${ROD_VIEWBOX.width} ${ROD_VIEWBOX.height}`}
      className={className}
      overflow="visible"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <RodArt bend={bend} />
    </svg>
  );
}

/** The rod drawn straight into a parent SVG's coordinates, laid out by `shape`. */
export function RodArt({ bend = 0, shape = DEFAULT_ROD }: { bend?: number; shape?: RodShape }) {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `rod-${uid}-${name}`;
  const tip = rodTip(bend, shape);
  const at = (t: number) => rodPoint(t, bend, shape);
  const width = (t: number) => rodWidth(t, shape);
  const outline = rodOutline(bend, shape);

  return (
    <g>
      <defs>
        <linearGradient id={id("cane")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7A5428" />
          <stop offset="0.35" stopColor="#B88A48" />
          <stop offset="0.75" stopColor="#D6B072" />
          <stop offset="1" stopColor="#E8CC92" />
        </linearGradient>
        <linearGradient id={id("grip")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C49A6C" />
          <stop offset="1" stopColor="#7E5A38" />
        </linearGradient>
      </defs>

      {/* Shadow side of the cane, then the cane itself. */}
      <path d={outline} fill="#3A2410" opacity="0.2" transform="translate(0 1.2)" />
      <path d={outline} fill={url(id("cane"))} />

      {/* Cork grip at the butt. */}
      <line
        x1={at(0.02).x}
        y1={at(0.02).y}
        x2={at(0.11).x}
        y2={at(0.11).y}
        stroke={url(id("grip"))}
        strokeWidth={width(0.06) + 3}
        strokeLinecap="round"
      />

      {ROD_NODES.map((t) => {
        const p = at(t);
        const w = width(t) + 1.2;
        return (
          <g
            key={t}
            transform={`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.angle.toFixed(2)})`}
          >
            <rect x={-1.1} y={-w / 2} width={2.2} height={w} rx={1} fill="#5E3E1C" opacity="0.85" />
            <rect
              x={0.4}
              y={-w / 2}
              width={0.8}
              height={w * 0.6}
              rx={0.4}
              fill="#F4DDA8"
              opacity="0.6"
            />
          </g>
        );
      })}

      <path
        d={rodHighlight(bend, shape)}
        fill="none"
        stroke="#FFF1CC"
        strokeOpacity="0.55"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {ROD_GUIDES.map((t) => {
        const p = at(t);
        const r = 1.6 + (1 - t) * 1.6;
        return (
          <g
            key={t}
            transform={`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${p.angle.toFixed(2)})`}
          >
            <line
              x1={0}
              y1={width(t) / 2}
              x2={0}
              y2={width(t) / 2 + r}
              stroke="#C7D1DB"
              strokeWidth="0.8"
            />
            <circle
              cx={0}
              cy={width(t) / 2 + r * 1.8}
              r={r}
              fill="none"
              stroke="#C7D1DB"
              strokeWidth="0.8"
            />
          </g>
        );
      })}

      <circle cx={tip.x} cy={tip.y} r="1.6" fill="#C7D1DB" />
    </g>
  );
}

const url = (id: string) => `url(#${id})`;
