import { useId } from "react";

/**
 * Small fish silhouette for project tags (DESIGN.md 8.6): gold for Gold-depth catches,
 * a faded dashed outline for the ghost card.
 */
const BODY =
  "M106 30 C101 23.4 88 19.6 70 19.8 C52 20 38 23.8 26.6 29.4 C38 35 52 38.8 70 38.6 C88 38.4 101 36 106 30 Z";
const TAIL =
  "M29 29.4 C23.4 26 18.4 21.4 13.6 16.4 C12 14.8 10.4 15.4 10.8 17.6 C12 22.4 13.6 26.4 15.6 30 C13.6 33.6 12 37.6 10.8 42.4 C10.4 44.6 12 45.2 13.6 43.6 C18.4 38.6 23.4 34 29 30.6 Z";
const DORSAL =
  "M72 20.4 C69 16.4 64.4 13.2 58.6 12.4 C56.6 12.2 55.6 13 56 14.4 C56.8 16.6 57.2 18.6 57.2 20.8 Z";

export function FishSilhouette({
  variant = "gold",
  className,
  width = 64,
}: {
  variant?: "gold" | "silver" | "ghost";
  className?: string;
  width?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const ghost = variant === "ghost";
  const fill = ghost ? "none" : `url(#fs-${uid})`;
  return (
    <svg
      viewBox="0 0 120 60"
      width={width}
      height={width / 2}
      className={className}
      aria-hidden
      overflow="visible"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`fs-${uid}`} x1="0" y1="0" x2="0" y2="1">
          {variant === "gold" ? (
            <>
              <stop offset="0" stopColor="#E8A21E" />
              <stop offset="0.6" stopColor="#FFC94A" />
              <stop offset="1" stopColor="#FFF0B8" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#7FA6BD" />
              <stop offset="1" stopColor="#DDEBF2" />
            </>
          )}
        </linearGradient>
        <radialGradient id={`fs-${uid}-glow`}>
          <stop offset="0" stopColor="#FFC94A" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FFC94A" stopOpacity="0" />
        </radialGradient>
      </defs>
      {variant === "gold" && (
        <ellipse cx="60" cy="30" rx="60" ry="28" fill={`url(#fs-${uid}-glow)`} />
      )}
      <g
        fill={fill}
        stroke={ghost ? "#5D7489" : "none"}
        strokeWidth={ghost ? 1.6 : 0}
        strokeDasharray={ghost ? "4 4" : undefined}
        strokeLinejoin="round"
      >
        <path d={TAIL} />
        <path d={DORSAL} />
        <path d={BODY} />
      </g>
      {!ghost && <circle cx="95.6" cy="27.4" r="2.3" fill="#3A2A05" />}
    </svg>
  );
}
