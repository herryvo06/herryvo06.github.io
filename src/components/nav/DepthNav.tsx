import { useCallback, useEffect, useRef, useState } from "react";
import { site, ui } from "../../content/site";
import { CAUGHT_EVENT } from "../../lib/events";
import { useReducedMotion } from "../../lib/useReducedMotion";
import { iconPosition, poseFor, type NavPose } from "../../lib/scroll";
import { scrollToSection } from "../../lib/scrollToSection";
import { useActiveIndex, useScrollFrac } from "../../lib/scrollSpy";
import { Kingfisher } from "../art/Kingfisher";

const count = site.nav.length;

/**
 * Depth-line navigation (DESIGN.md 7.1, 6.5): a fishing line down the right edge with seven
 * anchors; the kingfisher icon clings to it, slides with scroll and changes pose by layer.
 */
export default function DepthNav() {
  const reduced = useReducedMotion();
  const active = useActiveIndex();
  const iconRef = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState<NavPose>("perched");
  // After the Dickson fish is caught, the nav kingfisher holds it for a while (DESIGN.md 8.8).
  const [holding, setHolding] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    const onCaught = () => {
      setHolding(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setHolding(false), 8000);
    };
    window.addEventListener(CAUGHT_EVENT, onCaught);
    return () => {
      window.removeEventListener(CAUGHT_EVENT, onCaught);
      window.clearTimeout(timer);
    };
  }, []);

  const onFrame = useCallback(
    (frac: number) => {
      // Reduced motion: no scrub, the icon jumps between anchors.
      const f = reduced ? Math.round(frac) : frac;
      if (iconRef.current) iconRef.current.style.top = `${iconPosition(f, count) * 100}%`;
      setPose(poseFor(f, count));
    },
    [reduced],
  );
  useScrollFrac(onFrame);

  return (
    <nav
      aria-label={ui.sectionsNavLabel}
      className="fixed top-[15vh] right-0 z-40 hidden h-[70vh] w-(--nav-gutter) lg:block"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 right-[30px] h-full w-[1.5px] rounded-full"
        style={{
          background:
            "linear-gradient(180deg, var(--metal-bronze) 0%, var(--metal-silver) 55%, var(--metal-gold) 100%)",
        }}
      />
      <ol className="relative m-0 h-full list-none p-0">
        {site.nav.map((item, i) => {
          const isActive = i === active;
          return (
            <li
              key={item.id}
              className="absolute right-0 w-full -translate-y-1/2"
              style={{ top: `${(i / (count - 1)) * 100}%` }}
            >
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id, reduced);
                }}
                className="group relative flex h-8 items-center justify-end pr-[24px] outline-offset-0"
              >
                <span
                  className={`pointer-events-none absolute right-[52px] rounded-md bg-sky-top/90 px-2 py-1 font-mono text-[13px] whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${
                    isActive ? "text-kf-blue" : "text-ink"
                  }`}
                >
                  <span className="tabular">{item.depth}</span> {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`block h-3.5 w-3.5 rounded-full border-2 transition-all ${
                    isActive
                      ? "scale-125 border-kf-blue bg-kf-blue shadow-[0_0_12px_2px_var(--kf-blue)]"
                      : "border-ink-muted bg-sky-top group-hover:border-kf-blue"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ol>
      <div
        ref={iconRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[31px] w-9 translate-x-1/2 -translate-y-1/2"
        style={{ top: 0 }}
      >
        <Kingfisher
          pose={holding ? "holding" : pose}
          detail="simple"
          framing="tight"
          duration={reduced ? 0 : 0.4}
        />
      </div>
    </nav>
  );
}
