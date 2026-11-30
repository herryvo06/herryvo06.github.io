import { useId, useRef, type ReactNode, type RefObject } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { useReducedMotion } from "../../lib/useReducedMotion";
import { runWhileVisible } from "./artLoops";

/**
 * Fish (DESIGN.md 5.3): hand-built SVG, facing right, viewBox 0 0 120 60.
 * Rigged parts: body (with head), dorsal fin, tail, pectoral fin. Swimming = tail wag + body sway.
 */

export type FishSpecies = "slim" | "round" | "long";

export interface FishPalette {
  back: string;
  mid: string;
  belly: string;
  fin: string;
  finEdge: string;
  line: string;
  /** Fin opacity at the base and at the edge; gold fins stay opaque so water does not tint them. */
  finOpacity?: [number, number];
}

/** Water palette, lightened, so ordinary fish read as data rather than decoration. */
export const FISH_PALETTES: Record<FishSpecies | "gold", FishPalette> = {
  slim: {
    back: "#4F93AD",
    mid: "#8CC4D6",
    belly: "#DDF1F6",
    fin: "#9FD3E2",
    finEdge: "#D6F0F7",
    line: "#EAF7FB",
  },
  round: {
    back: "#2F7F97",
    mid: "#5FAFC2",
    belly: "#C9EBF1",
    fin: "#7CC6D6",
    finEdge: "#C2EAF2",
    line: "#E2F5F9",
  },
  long: {
    back: "#3F8A86",
    mid: "#7DB8B0",
    belly: "#D3EEE7",
    fin: "#93CEC4",
    finEdge: "#CBEDE6",
    line: "#E6F6F2",
  },
  gold: {
    back: "#D98A12",
    mid: "#FFC94A",
    belly: "#FFF2C2",
    fin: "#FFB938",
    finEdge: "#FFE08A",
    line: "#FFF8DD",
    finOpacity: [1, 0.86],
  },
};

interface Shape {
  body: string;
  tail: string;
  dorsal: string;
  pectoral: string;
  anal: string;
  gill: string;
  lateral: string;
  tailRays: string;
  dorsalRays: string;
  mouth: string;
  eye: [number, number, number];
  /** Joints: tail base, dorsal base, pectoral base, body centre. */
  joints: {
    tail: [number, number];
    dorsal: [number, number];
    pectoral: [number, number];
    centre: [number, number];
  };
}

const SHAPES: Record<FishSpecies, Shape> = {
  slim: {
    body: "M106 30 C101 23.4 88 19.6 70 19.8 C52 20 38 23.8 26.6 29.4 C38 35 52 38.8 70 38.6 C88 38.4 101 36 106 30 Z",
    tail: "M29 29.4 C23.4 26 18.4 21.4 13.6 16.4 C12 14.8 10.4 15.4 10.8 17.6 C12 22.4 13.6 26.4 15.6 30 C13.6 33.6 12 37.6 10.8 42.4 C10.4 44.6 12 45.2 13.6 43.6 C18.4 38.6 23.4 34 29 30.6 Z",
    dorsal:
      "M72 20.4 C69 16.4 64.4 13.2 58.6 12.4 C56.6 12.2 55.6 13 56 14.4 C56.8 16.6 57.2 18.6 57.2 20.8 Z",
    pectoral: "M85 33.6 C81 36.8 75.6 39.6 70.6 40.6 C74.4 37.6 78.4 35 82.6 33 Z",
    anal: "M47 36.4 C44 39.6 40 41.2 36.4 41.2 C38 39 39 37 39.4 35 Z",
    gill: "M89 22.4 C86.2 26 86 33.4 89 37",
    lateral: "M90 28.8 C70 28.2 48 28.8 30 29.6",
    tailRays: "M27 29.6 L15 19 M27 30 L17 30 M27 30.4 L15 41",
    dorsalRays: "M68 19.6 L59 12.6 M64 20 L57.6 14.6",
    mouth: "M105.6 30.2 L101.4 30.9",
    eye: [95.6, 27.4, 2.3],
    joints: { tail: [28, 30], dorsal: [63, 20.4], pectoral: [83, 34], centre: [66, 30] },
  },
  round: {
    body: "M103.4 29.4 C101.4 18.6 86.4 9.6 64.6 9.4 C46.6 9.2 34.6 18 28.4 30 C34.6 42 46.6 50.6 64.6 50.6 C85 50.6 98.4 44 102.6 35.4 C103.6 33.4 103.8 31.4 103.4 29.4 Z",
    tail: "M31.4 30 C25.6 25.2 20.6 20.4 15.4 16.2 C13.6 14.8 12.2 15.6 12.8 17.8 C14.4 22.6 15.8 26.4 17.2 30 C15.8 33.6 14.4 37.4 12.8 42.2 C12.2 44.4 13.6 45.2 15.4 43.8 C20.6 39.6 25.6 34.8 31.4 30 Z",
    dorsal:
      "M80 11.6 C76 7 69 4.2 61 3.8 C56.6 3.6 53.4 4.6 52.6 6 C53.6 8.4 54.4 10.8 54.4 13.6 Z",
    pectoral: "M84.6 35.6 C80.6 40 74.6 43 68.4 44 C72.4 40.2 77 37.2 82.6 35 Z",
    anal: "M58 49.6 C53.6 54.4 47.6 55.6 42.6 54.6 C44.6 52.4 46.2 49.6 47 47 Z",
    gill: "M84.4 15.6 C79 24 79 37.4 84.4 45.4",
    lateral: "M88 26.6 C70 23.6 50 24.6 32.4 30",
    tailRays: "M29.6 29.6 L17 19 M29.6 30 L19 30 M29.6 30.4 L17 41",
    dorsalRays: "M74 9.6 L64 4 M68 10 L60 4.6 M62 11 L56 6",
    mouth: "M103.2 31.4 L98.6 32",
    eye: [92.4, 25.6, 2.7],
    joints: { tail: [31, 30], dorsal: [66, 10], pectoral: [83, 35.4], centre: [66, 30] },
  },
  long: {
    body: "M112.4 30 C106.4 25.2 92.4 23.6 70.4 23.6 C48.4 23.6 30.4 26 18.4 29.6 C30.4 33.6 48.4 36.4 70.4 36.4 C92.4 36.4 106.4 34.8 112.4 30 Z",
    tail: "M20.6 29.6 C16 26.4 11.6 23.2 7.4 20.6 C5.6 19.6 4.6 20.6 5.2 22.4 C6.4 25.4 7.4 27.8 8.2 30 C7.4 32.2 6.4 34.6 5.2 37.6 C4.6 39.4 5.6 40.4 7.4 39.4 C11.6 36.8 16 33.6 20.6 30.4 Z",
    dorsal:
      "M41.6 25 C39 21.4 34.6 19.2 30 18.8 C27.6 18.6 26.6 19.6 27 21 C27.8 22.8 28.4 24.8 28.4 26.6 Z",
    pectoral: "M92.6 34 C88.6 36.6 83.6 38.4 78.6 39 C82.4 36.4 86.4 34.4 90.4 33 Z",
    anal: "M40.6 35 C36.6 39.4 31.6 41 27.4 40.4 C29.4 38 30.4 36 30.4 34 Z",
    gill: "M94.6 24.6 C92.4 27 92.4 33 94.6 35.4",
    lateral: "M96.4 29.4 C70 28.8 44 29.4 22.4 29.8",
    tailRays: "M19 29.6 L8.6 21.6 M19 30 L10 30 M19 30.4 L8.6 38.4",
    dorsalRays: "M38 24 L31 19.6 M34 25 L29 21",
    mouth: "M112 30.1 L105.4 30.7",
    eye: [101.6, 28, 2.1],
    joints: { tail: [20, 30], dorsal: [34, 25.4], pectoral: [91, 33.6], centre: [66, 30] },
  },
};

export interface FishProps {
  species?: FishSpecies;
  palette?: FishPalette;
  /** Tail wag + body sway. Off under reduced motion. */
  swimming?: boolean;
  /** Swim cycle speed multiplier (1 = calm). */
  speed?: number;
  /** Drawn behind the fish, e.g. a glow. */
  behind?: ReactNode;
  /** Drawn on the body, clipped to it (e.g. a scale pattern). Receives the body clip id. */
  overlay?: ReactNode;
  /** Faint scale texture on the body. */
  scales?: boolean;
  title?: string;
  className?: string;
  /** Outside ref to the fish's <svg>, for components that animate extra parts inside it. */
  svgRef?: RefObject<SVGSVGElement | null>;
  /** Size when nested inside another SVG (e.g. the lake scene), in the parent's units. */
  width?: number;
  height?: number;
}

export function Fish({
  species = "slim",
  palette = FISH_PALETTES[species],
  swimming = true,
  speed = 1,
  behind,
  overlay,
  scales = true,
  title,
  className,
  width,
  height,
  svgRef: outerRef,
}: FishProps) {
  const shape = SHAPES[species];
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `fish-${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const ownRef = useRef<SVGSVGElement>(null);
  const svgRef = outerRef ?? ownRef;
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const svg = svgRef.current;
      if (!svg || !swimming || reduced) return;
      const part = (name: string) => svg.querySelector<SVGGElement>(`[data-fish="${name}"]`);
      const rotateAt =
        (el: SVGGElement | null, [x, y]: [number, number]) =>
        (deg: number) =>
          el?.setAttribute("transform", `rotate(${deg.toFixed(2)} ${x} ${y})`);
      const cycle = 0.9 / speed;
      const loops: gsap.core.Animation[] = [];

      const setTail = rotateAt(part("tail"), shape.joints.tail);
      const setSway = rotateAt(part("sway"), shape.joints.centre);
      const setDorsal = rotateAt(part("dorsal"), shape.joints.dorsal);
      const setPectoral = rotateAt(part("pectoral"), shape.joints.pectoral);
      const s = { tail: -1, sway: 1, dorsal: -1, pectoral: -1 };

      loops.push(
        gsap.to(s, {
          tail: 1,
          duration: cycle / 2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          onUpdate: () => setTail(s.tail * 16),
        }),
        // The body sways against the tail, half a beat behind.
        gsap.to(s, {
          sway: -1,
          duration: cycle / 2,
          delay: cycle / 4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          onUpdate: () => setSway(s.sway * 2.4),
        }),
        gsap.to(s, {
          dorsal: 1,
          duration: cycle * 0.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          onUpdate: () => setDorsal(s.dorsal * 4),
        }),
        gsap.to(s, {
          pectoral: 1,
          duration: cycle * 0.6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          onUpdate: () => setPectoral(s.pectoral * 12),
        }),
      );
      return runWhileVisible(svg, loops);
    },
    { dependencies: [swimming, reduced, speed, species], scope: svgRef },
  );

  const [ex, ey, er] = shape.eye;

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 120 60"
      className={className}
      width={width}
      height={height}
      overflow="visible"
      xmlns="http://www.w3.org/2000/svg"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <defs>
        <linearGradient id={id("body")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette.back} />
          <stop offset="0.45" stopColor={palette.mid} />
          <stop offset="0.78" stopColor={palette.belly} />
          <stop offset="1" stopColor={palette.mid} />
        </linearGradient>
        <linearGradient id={id("fin")} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor={palette.fin} stopOpacity={palette.finOpacity?.[0] ?? 0.85} />
          <stop
            offset="1"
            stopColor={palette.finEdge}
            stopOpacity={palette.finOpacity?.[1] ?? 0.35}
          />
        </linearGradient>
        <linearGradient id={id("rim")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="0.28" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("head-shade")} cx="0.9" cy="0.45" r="0.35">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <pattern id={id("scales")} width="4.4" height="3.6" patternUnits="userSpaceOnUse">
          <path
            d="M0 3.6 A2.2 2.2 0 0 1 4.4 3.6"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.065"
            strokeWidth="0.4"
          />
        </pattern>
        <clipPath id={id("clip")}>
          <path d={shape.body} />
        </clipPath>
      </defs>

      {behind}
      <g data-fish="sway">
        <g data-fish="tail">
          <path d={shape.tail} fill={url("fin")} />
          <path
            d={shape.tailRays}
            stroke={palette.finEdge}
            strokeOpacity="0.5"
            strokeWidth="0.45"
            fill="none"
            strokeLinecap="round"
          />
        </g>
        <path d={shape.anal} fill={url("fin")} opacity="0.85" />
        <g data-fish="dorsal">
          <path d={shape.dorsal} fill={url("fin")} />
          <path
            d={shape.dorsalRays}
            stroke={palette.finEdge}
            strokeOpacity="0.55"
            strokeWidth="0.45"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        <path d={shape.body} fill={url("body")} />
        <g clipPath={url("clip")}>
          {scales && <rect x="0" y="0" width="120" height="60" fill={url("scales")} />}
          {overlay}
          <rect x="0" y="0" width="120" height="60" fill={url("head-shade")} />
          <rect x="0" y="0" width="120" height="60" fill={url("rim")} />
        </g>
        <path
          d={shape.lateral}
          fill="none"
          stroke={palette.line}
          strokeOpacity="0.55"
          strokeWidth="0.6"
          strokeLinecap="round"
        />
        <path
          d={shape.mouth}
          fill="none"
          stroke={palette.back}
          strokeOpacity="0.7"
          strokeWidth="0.6"
          strokeLinecap="round"
        />
        <path
          d={shape.gill}
          fill="none"
          stroke={palette.back}
          strokeOpacity="0.55"
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        <g data-fish="pectoral">
          <path d={shape.pectoral} fill={url("fin")} />
        </g>

        <circle cx={ex} cy={ey} r={er + 0.6} fill={palette.finEdge} opacity="0.75" />
        <circle cx={ex} cy={ey} r={er} fill={palette.back} />
        <circle cx={ex} cy={ey} r={er * 0.72} fill="#0A141C" />
        <circle cx={ex + er * 0.3} cy={ey - er * 0.32} r={er * 0.24} fill="#FFFFFF" opacity="0.9" />
      </g>
    </svg>
  );
}
