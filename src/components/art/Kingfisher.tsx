import { useId, useRef, useState } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { useReducedMotion } from "../../lib/useReducedMotion";
import {
  mixPoses,
  poseValues,
  transformOf,
  type KingfisherPose,
  type PoseValues,
  type Rigged,
} from "./kingfisherRig";

/**
 * Common kingfisher (Alcedo atthis), hand-built rigged SVG (DESIGN.md 5.1, 5.2).
 * Drawn facing right in the perched layout; poses are part transforms around joints.
 */

/** Palette from tokens.css plus art-only shades (SVG paints need literal colours). */
const C = {
  blue: "#18B4F0",
  blueDeep: "#0A6FB8",
  blueNight: "#0A3E73",
  navy: "#082A4F",
  cyan: "#7FE3FF",
  electric: "#4FD8FF",
  orange: "#FF7A1F",
  orangeLight: "#FFA45C",
  orangeDeep: "#D2560B",
  white: "#F4F8FA",
  beak: "#16191F",
  beakLight: "#3A404B",
  foot: "#F0503A",
  gold: "#FFC94A",
};

export interface KingfisherProps {
  pose?: KingfisherPose;
  /** "simple" drops fine feather detail for small sizes (the 36 px nav icon). Default: simple for `nav`. */
  detail?: "full" | "simple";
  /** "tight" crops the viewBox to the bird for icons. */
  framing?: "scene" | "tight";
  /** Idle life: blink, head tilts, feather shimmer (DESIGN.md 5.2). Off under reduced motion. */
  idle?: boolean;
  /** Seconds for a pose change; 0 jumps. */
  duration?: number;
  /** Accessible name; without it the bird is decorative. */
  title?: string;
  className?: string;
}

/** Head-tilt pivot and eyelid hinge, in viewBox units. */
const TILT_PIVOT = "114 62";
const LID_HINGE = [134, 40.2] as const;
const lidTransform = (closed: number) =>
  `translate(${LID_HINGE[0]} ${LID_HINGE[1]}) scale(1 ${closed.toFixed(3)}) translate(${-LID_HINGE[0]} ${-LID_HINGE[1]})`;

function applyPose(svg: SVGSVGElement, values: PoseValues) {
  for (const el of svg.querySelectorAll<SVGGElement>("[data-part]")) {
    const part = el.dataset.part as Rigged;
    el.setAttribute("transform", transformOf(part, values[part]));
    el.setAttribute("opacity", String(Math.round(values[part].o * 1000) / 1000));
  }
}

export function Kingfisher({
  pose = "perched",
  detail = pose === "nav" ? "simple" : "full",
  framing = "scene",
  idle = true,
  duration = 0.6,
  title,
  className,
}: KingfisherProps) {
  const full = detail === "full";
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `kf-${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const svgRef = useRef<SVGSVGElement>(null);
  // React renders the first pose only; later poses are applied to the DOM so they can tween.
  const [initial] = useState(() => poseValues(pose));
  const current = useRef<PoseValues>(initial);
  const reduced = useReducedMotion();

  // Pose changes: tween every part from wherever it is now (DESIGN.md 6.1).
  useGSAP(
    () => {
      const svg = svgRef.current;
      if (!svg) return;
      const from = current.current;
      const to = poseValues(pose);
      if (reduced || duration === 0) {
        current.current = to;
        applyPose(svg, to);
        return;
      }
      const progress = { t: 0 };
      gsap.to(progress, {
        t: 1,
        duration: pose === "dive" ? duration * 0.6 : duration,
        ease: pose === "dive" ? "power3.in" : "power2.out",
        onUpdate: () => {
          current.current = mixPoses(from, to, progress.t);
          applyPose(svg, current.current);
        },
      });
    },
    { dependencies: [pose, reduced, duration], scope: svgRef },
  );

  // Idle life: blink every 3–6 s, small head tilts, shimmer on the back.
  // Loops pause while the tab is hidden or the bird is off-screen.
  useGSAP(
    () => {
      const svg = svgRef.current;
      if (!svg || !idle || reduced) return;
      const lid = svg.querySelector<SVGElement>("[data-idle=lid]");
      const tilt = svg.querySelector<SVGGElement>("[data-idle=tilt]");
      const loops: gsap.core.Animation[] = [];

      if (lid) {
        const state = { closed: 0 };
        const blink = gsap.timeline({ repeat: -1, repeatRefresh: true, delay: 1.5 });
        blink
          .to(state, {
            closed: 1,
            duration: 0.07,
            ease: "power1.in",
            onUpdate: () => lid.setAttribute("transform", lidTransform(state.closed)),
          })
          .to(state, {
            closed: 0,
            duration: 0.11,
            ease: "power1.out",
            onUpdate: () => lid.setAttribute("transform", lidTransform(state.closed)),
          })
          .to({}, { duration: () => gsap.utils.random(3, 6) });
        loops.push(blink);
      }

      if (tilt) {
        const state = { deg: 0 };
        const tilts = gsap.timeline({ repeat: -1, repeatRefresh: true });
        tilts
          .to(state, {
            deg: () => gsap.utils.random(-5, 6),
            duration: () => gsap.utils.random(0.5, 0.9),
            ease: "sine.inOut",
            onUpdate: () =>
              tilt.setAttribute("transform", `rotate(${state.deg.toFixed(2)} ${TILT_PIVOT})`),
          })
          .to({}, { duration: () => gsap.utils.random(1.6, 3.6) });
        loops.push(tilts);
      }

      for (const name of ["stripe", "wing", "crown"]) {
        const grad = svg.querySelector(`#${CSS.escape(id(name))}`);
        if (!grad) continue;
        loops.push(
          gsap.fromTo(
            grad,
            { attr: { gradientTransform: "translate(-0.08 -0.06)" } },
            {
              attr: { gradientTransform: "translate(0.1 0.08)" },
              duration: 3.4,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            },
          ),
        );
      }

      let onScreen = true;
      const sync = () => {
        const run = onScreen && document.visibilityState !== "hidden";
        for (const loop of loops) loop.paused(!run);
      };
      document.addEventListener("visibilitychange", sync);
      const io =
        typeof IntersectionObserver === "undefined"
          ? null
          : new IntersectionObserver(([entry]) => {
              onScreen = entry.isIntersecting;
              sync();
            });
      io?.observe(svg);
      return () => {
        document.removeEventListener("visibilitychange", sync);
        io?.disconnect();
      };
    },
    { dependencies: [idle, reduced], scope: svgRef },
  );

  const rig = (part: Rigged) => ({
    "data-part": part,
    transform: transformOf(part, initial[part]),
    opacity: initial[part].o,
  });

  return (
    <svg
      ref={svgRef}
      viewBox={framing === "tight" ? "46 16 164 128" : "0 0 240 180"}
      className={className}
      overflow="visible"
      xmlns="http://www.w3.org/2000/svg"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <defs>
        <linearGradient id={id("back")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={C.blue} />
          <stop offset="0.55" stopColor={C.blueDeep} />
          <stop offset="1" stopColor={C.blueNight} />
        </linearGradient>
        <linearGradient id={id("stripe")} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.cyan} />
          <stop offset="1" stopColor={C.electric} />
        </linearGradient>
        <radialGradient id={id("breast")} cx="0.72" cy="0.38" r="0.75">
          <stop offset="0" stopColor={C.orangeLight} />
          <stop offset="0.45" stopColor={C.orange} />
          <stop offset="1" stopColor={C.orangeDeep} />
        </radialGradient>
        <linearGradient id={id("wing")} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.blue} />
          <stop offset="0.5" stopColor={C.blueDeep} />
          <stop offset="1" stopColor={C.navy} />
        </linearGradient>
        <linearGradient id={id("primaries")} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0.12" stopColor={C.blueNight} stopOpacity="0" />
          <stop offset="0.42" stopColor={C.blueNight} stopOpacity="0.95" />
          <stop offset="1" stopColor="#051A33" />
        </linearGradient>
        <radialGradient id={id("crown")} cx="0.55" cy="0.2" r="0.9">
          <stop offset="0" stopColor={C.electric} />
          <stop offset="0.5" stopColor={C.blue} />
          <stop offset="1" stopColor={C.blueDeep} />
        </radialGradient>
        <linearGradient id={id("beak")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.beakLight} />
          <stop offset="0.5" stopColor={C.beak} />
          <stop offset="1" stopColor="#0B0D11" />
        </linearGradient>
        <linearGradient id={id("rim")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="0.22" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("belly-shade")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#7A2A00" stopOpacity="0" />
          <stop offset="1" stopColor="#7A2A00" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={id("wing-shadow")} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#6B2400" stopOpacity="0.4" />
          <stop offset="1" stopColor="#6B2400" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("fish-glow")}>
          <stop offset="0" stopColor={C.gold} stopOpacity="0.45" />
          <stop offset="1" stopColor={C.gold} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("fish")} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#FFF1B8" />
          <stop offset="0.5" stopColor={C.gold} />
          <stop offset="1" stopColor="#D9961A" />
        </radialGradient>
        <clipPath id={id("body-clip")}>
          <path d={BODY} />
        </clipPath>
        <clipPath id={id("head-clip")}>
          <path d={HEAD} />
        </clipPath>
      </defs>

      <g {...rig("root")}>
        {/* Far wing: a darker sliver above the back. */}
        <g {...rig("wingR")}>
          <path d={WING} fill={C.navy} transform="translate(-2 -3) rotate(-4 112 62)" />
        </g>

        <g {...rig("tail")}>
          <path d={TAIL} fill={url("wing")} />
          <path d={TAIL_SHEEN} fill={C.blue} opacity="0.5" />
        </g>

        <g {...rig("body")}>
          <path d={BODY} fill={url("breast")} />
          <g clipPath={url("body-clip")}>
            <path d={MANTLE} fill={url("back")} />
            <path d={STRIPE} fill={url("stripe")} />
            <path d={WING_SHADOW} fill={url("wing-shadow")} />
            <path d={CHEST_LIGHT} fill="#FFD2A6" opacity="0.28" />
            <rect x="40" y="40" width="110" height="90" fill={url("belly-shade")} />
            <rect x="40" y="44" width="110" height="90" fill={url("rim")} />
          </g>
        </g>

        <g {...rig("feet")}>
          <path d={LEGS} fill="none" stroke={C.foot} strokeWidth="2.6" strokeLinecap="round" />
          <path d={TOES} fill={C.foot} />
        </g>

        <g {...rig("wingL")}>
          <path d={WING} fill={url("wing")} />
          <path d={PRIMARIES} fill={url("primaries")} />
          {full && (
            <>
              <path
                d={PRIMARY_LINES}
                fill="none"
                stroke={C.blue}
                strokeOpacity="0.35"
                strokeWidth="0.8"
              />
              <g fill={C.cyan} opacity="0.85">
                {COVERT_SPOTS.map(([cx, cy, r], i) => (
                  <ellipse
                    key={i}
                    cx={cx}
                    cy={cy}
                    rx={r}
                    ry={r * 0.7}
                    transform={`rotate(-50 ${cx} ${cy})`}
                  />
                ))}
              </g>
            </>
          )}
          <path
            d={WING_RIM}
            fill="none"
            stroke={C.cyan}
            strokeOpacity="0.6"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </g>

        <g {...rig("head")}>
          <g data-idle="tilt">
            <path d={HEAD} fill={url("crown")} />
            <g clipPath={url("head-clip")}>
              <path d={NAPE_SHADE} fill={C.blueNight} opacity="0.45" />
              <path d={NECK_PATCH} fill={C.white} />
              <path d={CHEEK} fill={url("breast")} />
              <path d={MOUSTACHE} fill={C.blueDeep} />
              <path d={THROAT} fill={C.white} />
              {full && (
                <g
                  fill="none"
                  stroke={C.cyan}
                  strokeOpacity="0.42"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                >
                  {CROWN_BARS.map((d, i) => (
                    <path key={i} d={d} />
                  ))}
                </g>
              )}
              <path d={EYE_MASK} fill={C.blueDeep} opacity="0.75" />
              <path d={LORES} fill={C.orange} />
              <rect x="96" y="22" width="60" height="50" fill={url("rim")} />
            </g>

            <g {...rig("eye")}>
              <circle cx="134" cy="44" r="3.5" fill="#0B1622" />
              <circle cx="134" cy="44" r="2.8" fill="#1A0E08" />
              <circle cx="135" cy="43" r="0.95" fill="#FFFFFF" />
              {full && <circle cx="133" cy="45.1" r="0.4" fill="#FFFFFF" opacity="0.55" />}
              <ellipse
                data-idle="lid"
                cx="134"
                cy="44"
                rx="4"
                ry="3.9"
                fill={C.blueDeep}
                stroke={C.navy}
                strokeWidth="0.6"
                transform={lidTransform(0)}
              />
            </g>

            <g {...rig("beak")}>
              {/* Held fish sits behind both mandibles, so the beak reads as clamping it. */}
              <g {...rig("fish")}>
                <circle cx="175" cy="51" r="20" fill={url("fish-glow")} />
                <g transform="translate(175 51) rotate(68) scale(1.55)">
                  <path d={FISH_TAIL} fill="#E8A92A" />
                  <path d={FISH_BODY} fill={url("fish")} />
                  <path d={FISH_FIN} fill="#E8A92A" opacity="0.9" />
                  <path
                    d={FISH_SHEEN}
                    fill="none"
                    stroke="#FFF6D6"
                    strokeOpacity="0.8"
                    strokeWidth="0.7"
                    strokeLinecap="round"
                  />
                  <circle cx="5.6" cy="-0.9" r="0.85" fill="#3A2A05" />
                </g>
              </g>
              <path d={BEAK_LOWER} fill={C.beak} />
              <path d={BEAK_UPPER} fill={url("beak")} />
              <path
                d={BEAK_GAPE}
                fill="none"
                stroke="#000000"
                strokeOpacity="0.7"
                strokeWidth="0.7"
              />
              {full && (
                <path
                  d={BEAK_RIDGE}
                  fill="none"
                  stroke="#9AA3B2"
                  strokeOpacity="0.5"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                />
              )}
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

// ── Geometry (viewBox 0 0 240 180, perched, facing right) ─────────────────────

const BODY =
  "M106 50 C90 55 75 74 68 96 C63 109 65 118 75 121 C93 124 114 114 125 97 C132 85 134 71 130 61 C125 52 116 48 106 50 Z";
const MANTLE =
  "M107 48 C89 54 74 74 66 98 C64 108 66 116 71 119 C79 101 93 83 113 67 C120 61 120 51 107 48 Z";
const STRIPE =
  "M106 53 C92 61 80 78 72 99 C71 103 71 107 72 110 C79 94 91 79 104 67 C110 62 111 56 106 53 Z";
/** Soft shadow the near wing casts on the orange flank. */
const WING_SHADOW =
  "M121 70 C116 84 106 97 94 108 C86 115 78 120 70 123 L80 124 C96 116 110 104 120 90 C124 84 125 76 121 70 Z";
const CHEST_LIGHT = "M126 66 C130 74 129 86 123 96 C127 86 128 76 124 68 Z";
const WING =
  "M117 59 C107 58 93 67 84 81 C76 94 69 108 62 120 L57 129 C66 126 75 121 83 114 C95 104 108 92 116 80 C120 73 121 63 117 59 Z";
/** Primaries with separated, rounded feather tips. */
const PRIMARIES =
  "M101 92 C95 99 89 104 84 108.6 C77 115 69 121 60 126 C58.4 127.2 57.4 128.6 58.6 129 C62 128.4 65 127 67.6 125.6 C66.6 127.2 66.4 128.6 67.8 128.6 C71 127.4 74 125.4 76.4 123.4 C76 125 76.6 126 78 125.4 C83 121.4 88 115 93 108.4 C97 103.4 100.4 98 101 92 Z";
const PRIMARY_LINES = "M84 108 C77 115 70 121 63 126 M88 110 C82 116 76 121 70 125.6";
const WING_RIM = "M117 60 C107 59 94 67 85 80 C80 88 76 95 72 102";
const COVERT_SPOTS: [number, number, number][] = [
  [110, 66, 1.3],
  [104, 71, 1.4],
  [98, 77, 1.4],
  [92, 84, 1.3],
  [113, 72, 1.2],
  [107, 77, 1.35],
  [101, 83, 1.35],
  [95, 90, 1.2],
  [110, 81, 1.1],
  [104, 88, 1.15],
  [98, 95, 1],
];
const TAIL =
  "M71 111 C67 118 63 125 60 132 C59 134.6 61 136.4 63.6 135.6 C66 134.6 68 132 70 129 C73.6 123.6 77.4 118 81 113 Z";
const TAIL_SHEEN = "M71.6 113 C68 119 64.6 125 62 131 C65 125.6 68.6 119.6 73.4 114 Z";
const LEGS = "M91.4 118.4 L90.6 122.6 M98 117.6 L97.8 122.8";
/** Toes wrapped over the perch: small rounded pads. */
const TOES =
  "M86.4 124.6 C87.4 122.4 90.6 121.8 93 122.6 C94.4 123.2 95 124.4 94.4 125.4 C92 125.2 89 125.4 86.4 124.6 Z " +
  "M93.6 124.8 C94.8 122.6 98 122 100.4 122.8 C101.8 123.4 102.4 124.8 101.8 125.8 C99.4 125.6 96.2 125.6 93.6 124.8 Z";

const HEAD =
  "M104 52 C101 38 110 27 124 26 C133 25.4 139.4 29.4 143.4 36 C146 41 147.4 48 147.6 55.6 C143 62 135 67 125 68 C113 68 105 62 104 52 Z";
const NECK_PATCH =
  "M106 48.6 C108.6 47.4 111.6 48.6 112.6 51.6 C113.4 54.6 112.4 58.4 110 61.6 C109 63 107.4 63.4 106.6 62 C105.4 58 105.2 52.6 106 48.6 Z";
const CHEEK =
  "M111.2 50.6 C113 46.6 118.6 44.6 125 45 C129 45.3 132 47 135.6 48 C139 48.8 143 48.6 147 48 L147 52 C140 55 131 57 122.6 56.8 C116.6 56.6 112.4 55 111.2 50.6 Z";
const LORES = "M138 41.5 C141 40.5 144 41 146.5 43 L147 48 C143 48.5 140 47.5 138.5 45.5 Z";
/** Dark blue mask around the eye where the crown meets the cheek. */
const EYE_MASK =
  "M128.4 44.6 C129.4 40.8 133 39.4 136.4 40.2 C139 40.8 140.6 43 140.4 45.4 C138.6 48 134.4 49 131 48 C129.2 47.4 128.4 46.2 128.4 44.6 Z";
const MOUSTACHE =
  "M114 57.4 C122 59.4 134 58.6 147 53 L147 57 C138 61.4 126 63.4 116 61.2 C113.6 60.6 112.8 58.4 114 57.4 Z";
const THROAT = "M124 63 C134 62 141 60 147 57 L147 72 L118 72 C119 67 121 64 124 63 Z";
const NAPE_SHADE = "M104 52 C103 44 106 36 112 31 C108 38 107 46 110 56 C108 60 106 58 104 52 Z";

/** Pale barring on the crown: short dashes scattered along the skull curve (deterministic jitter). */
const CROWN_BARS: string[] = (() => {
  const out: string[] = [];
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const f = (n: number) => n.toFixed(2);
  for (let row = 0; row < 4; row++) {
    const radius = 20.5 - row * 4;
    const count = 8 - row;
    for (let i = 0; i < count; i++) {
      const deg = 206 + ((i + 0.5 + rand() * 0.3) * 116) / count;
      const a = (deg * Math.PI) / 180;
      const x = 124 + (radius + rand() * 1.2) * Math.cos(a);
      const y = 49 + (radius + rand() * 1.2) * Math.sin(a);
      if (y > 40 && x > 117) continue;
      const len = 1.1 + Math.abs(rand()) * 0.8;
      const tx = -Math.sin(a) * len;
      const ty = Math.cos(a) * len;
      out.push(`M${f(x - tx)} ${f(y - ty)} L${f(x + tx)} ${f(y + ty)}`);
    }
  }
  return out;
})();

const BEAK_UPPER =
  "M142.2 35.4 C144.6 36.6 147 37.6 149.4 38.4 C165 42.4 182 47.2 201 53 C186 51.6 168 50.2 145.6 49.6 C144.6 44.6 143.6 40 142.2 35.4 Z";
const BEAK_LOWER =
  "M145.6 49.6 C168 50.2 186 51.6 201 53 C188 54.8 172 56.6 150 57 C148.4 57 147.2 56.4 146.6 55.4 C146 53.6 145.7 51.6 145.6 49.6 Z";
const BEAK_RIDGE = "M143 36.4 C160 41.6 180 47.4 198 52.6";
const BEAK_GAPE = "M145.2 49.6 C168 50.2 186 51.6 200 53";
/** Small golden fish, drawn horizontally around (0, 0) facing right. */
const FISH_BODY = "M-8.6 0 C-5 -4.4 3.6 -4.6 8.8 -0.2 C4 4.2 -5 4.4 -8.6 0 Z";
const FISH_TAIL = "M-7.4 0 C-10 -2.6 -12 -4.4 -14 -5 C-13 -2 -13 2 -14 5 C-12 4.4 -10 2.6 -7.4 0 Z";
const FISH_FIN = "M-2 -3.6 C0 -6 3 -6 4.4 -3.6 Z";
const FISH_SHEEN = "M-5 -1.6 C-1 -3.2 3 -3.2 6.4 -1.4";
