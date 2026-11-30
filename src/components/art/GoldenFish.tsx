import { useId } from "react";
import { FISH_PALETTES, Fish, type FishProps } from "./Fish";

/**
 * Golden fish of the Gold layer (DESIGN.md 5.3): ordinary anatomy in --gold-glow with a soft
 * radial glow behind it (a gradient, not a per-frame SVG filter).
 */
export function GoldenFish({ species = "slim", ...props }: Omit<FishProps, "palette" | "behind">) {
  const glowId = `golden-glow-${useId().replace(/:/g, "")}`;
  return (
    <Fish
      species={species}
      palette={FISH_PALETTES.gold}
      behind={
        <>
          <defs>
            <radialGradient id={glowId}>
              <stop offset="0" stopColor="#FFC94A" stopOpacity="0.5" />
              <stop offset="0.55" stopColor="#FFC94A" stopOpacity="0.16" />
              <stop offset="1" stopColor="#FFC94A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="62" cy="30" rx="62" ry="30" fill={`url(#${glowId})`} />
        </>
      }
      {...props}
    />
  );
}
