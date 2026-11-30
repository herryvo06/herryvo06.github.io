import { useId, useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { useReducedMotion } from "../../lib/useReducedMotion";
import { runWhileVisible } from "./artLoops";

/**
 * The lure (DESIGN.md 5.4): a small fly in kingfisher colours, hanging from its hook eye.
 * viewBox 0 0 40 40; the line attaches at LURE_EYE.
 */
export const LURE_EYE = { x: 20, y: 4.6 };

export function Lure({
  idle = true,
  className,
  width,
  height,
}: {
  idle?: boolean;
  className?: string;
  /** Size when nested inside another SVG, in the parent's units. */
  width?: number;
  height?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `lure-${uid}-${name}`;
  const svgRef = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const svg = svgRef.current;
      if (!svg || !idle || reduced) return;
      const wings = svg.querySelector<SVGGElement>("[data-lure=wings]");
      const state = { deg: -1 };
      const loop = gsap.to(state, {
        deg: 1,
        duration: 0.7,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        onUpdate: () =>
          wings?.setAttribute("transform", `rotate(${(state.deg * 6).toFixed(2)} 20 11)`),
      });
      return runWhileVisible(svg, [loop]);
    },
    { dependencies: [idle, reduced], scope: svgRef },
  );

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 40 40"
      className={className}
      width={width}
      height={height}
      overflow="visible"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={id("body")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#D2560B" />
          <stop offset="0.45" stopColor="#FF9A4A" />
          <stop offset="1" stopColor="#E0640F" />
        </linearGradient>
        <linearGradient id={id("wing")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#18B4F0" />
          <stop offset="1" stopColor="#7FE3FF" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={id("steel")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8D99A6" />
          <stop offset="0.5" stopColor="#E3E9EE" />
          <stop offset="1" stopColor="#6E7A86" />
        </linearGradient>
      </defs>

      {/* Hook: eye, shank, bend and point. */}
      <circle
        cx={LURE_EYE.x}
        cy={LURE_EYE.y}
        r="1.9"
        fill="none"
        stroke={`url(#${id("steel")})`}
        strokeWidth="1.1"
      />
      <path
        d="M20 6.6 L20 27 C20 32.4 25.8 33.6 27.4 29.4 L27.6 27.2"
        fill="none"
        stroke={`url(#${id("steel")})`}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M27.6 27.2 L26.4 29.4 L28.6 28.6 Z" fill="#C7D1DB" />

      {/* Tail tuft and swept wings behind the body. */}
      <path
        d="M20 23.6 C18.6 27 17 30 14.6 32.6 C17.6 31 19.4 28.6 20.8 25 Z"
        fill="#7FE3FF"
        opacity="0.8"
      />
      <g data-lure="wings">
        <path
          d="M19.4 10.6 C15.8 15 13.6 20.6 13.4 27.4 C15.6 22.6 17.6 17.8 20.4 12.4 Z"
          fill={`url(#${id("wing")})`}
        />
        <path
          d="M20.6 10.6 C24.2 15 26.2 20 26.6 26 C24.4 21.6 22.4 17.4 19.8 12.6 Z"
          fill={`url(#${id("wing")})`}
          opacity="0.75"
        />
      </g>

      {/* Thread body with a gold rib. */}
      <path
        d="M18 11.4 C17.8 15.6 18.4 20.4 19.4 24.4 L20.6 24.4 C21.6 20.4 22.2 15.6 22 11.4 Z"
        fill={`url(#${id("body")})`}
      />
      <path
        d="M18.2 14 L21.8 15.2 M18.4 17 L21.6 18.2 M18.8 20 L21.2 21.2 M19.2 22.8 L20.8 23.6"
        stroke="#FFC94A"
        strokeWidth="0.55"
        strokeLinecap="round"
      />

      {/* Blue hackle collar: a soft fan with fine fibres. */}
      <path
        d="M20 9.4 C16 9.8 13.4 12 12.8 15.4 C15.4 13.6 17.6 12.9 20 12.7 C22.4 12.9 24.6 13.6 27.2 15.4 C26.6 12 24 9.8 20 9.4 Z"
        fill="#18B4F0"
        opacity="0.78"
      />
      <path
        d="M20 10 L13.6 14.6 M20 10 L15.6 14.8 M20 10 L17.8 14.4 M20 10 L22.2 14.4 M20 10 L24.4 14.8 M20 10 L26.4 14.6"
        stroke="#7FE3FF"
        strokeOpacity="0.7"
        strokeWidth="0.35"
        strokeLinecap="round"
      />
      <ellipse cx="20" cy="9.8" rx="2.6" ry="1.9" fill="#0A6FB8" />
      <ellipse cx="19.3" cy="9.2" rx="0.9" ry="0.5" fill="#7FE3FF" opacity="0.8" />
    </svg>
  );
}
