import { useCallback, useEffect, useRef, useState } from "react";
import { site, ui } from "../../content/site";
import { useReducedMotion } from "../../lib/useReducedMotion";
import { iconPosition, poseFor, type NavPose } from "../../lib/scroll";
import { scrollToSection } from "../../lib/scrollToSection";
import { useActiveIndex, useScrollFrac } from "../../lib/scrollSpy";
import { Kingfisher } from "../art/Kingfisher";

const count = site.nav.length;

/** Below 1024 px: slim bottom progress line with the kingfisher riding it; a sheet lists the sections (7.1). */
export default function MobileDepthBar() {
  const reduced = useReducedMotion();
  const active = useActiveIndex();
  const iconRef = useRef<HTMLDivElement>(null);
  const [pose, setPose] = useState<NavPose>("perched");
  const [open, setOpen] = useState(false);

  const onFrame = useCallback(
    (frac: number) => {
      const f = reduced ? Math.round(frac) : frac;
      if (iconRef.current) iconRef.current.style.left = `${iconPosition(f, count) * 100}%`;
      setPose(poseFor(f, count));
    },
    [reduced],
  );
  useScrollFrac(onFrame);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      {open && (
        <nav
          id="mobile-sections"
          aria-label={ui.mobileNav.title}
          className="glass mx-(--pad-x-mobile) mb-2 p-3"
        >
          <ol className="m-0 list-none p-0">
            {site.nav.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={i === active ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    scrollToSection(item.id, reduced);
                  }}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ${
                    i === active ? "text-kf-blue" : "text-ink"
                  }`}
                >
                  <span className="depth-tag tabular w-8">{item.depth}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="flex items-center gap-3 bg-sky-top/85 px-(--pad-x-mobile) py-2 backdrop-blur">
        <div className="relative h-9 flex-1">
          <div
            aria-hidden="true"
            className="absolute top-1/2 right-0 left-0 h-[1.5px] -translate-y-1/2"
            style={{
              background:
                "linear-gradient(90deg, var(--metal-bronze), var(--metal-silver) 55%, var(--metal-gold))",
            }}
          />
          <div
            ref={iconRef}
            aria-hidden="true"
            className="absolute top-1/2 w-9 -translate-x-1/2 -translate-y-1/2"
            style={{ left: 0 }}
          >
            <Kingfisher pose={pose} detail="simple" framing="tight" duration={reduced ? 0 : 0.4} />
          </div>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-sections"
          aria-label={open ? ui.mobileNav.close : ui.mobileNav.open}
          onClick={() => setOpen((o) => !o)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-card-border text-ink"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M2 4.5h14M2 9h14M2 13.5h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
