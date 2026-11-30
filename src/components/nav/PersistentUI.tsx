import { site, ui } from "../../content/site";
import { useReducedMotion } from "../../lib/useReducedMotion";
import { scrollToSection } from "../../lib/scrollToSection";
import { useActiveIndex } from "../../lib/scrollSpy";

/** Wordmark (top-left) and Résumé button (top-right), shown once the visitor leaves the hero (DESIGN.md 7.2). */
export default function PersistentUI() {
  const reduced = useReducedMotion();
  const visible = useActiveIndex() > 0;
  // `invisible` also removes the controls from the tab order while the hero is in view.
  const state = visible ? "opacity-100" : "invisible opacity-0";
  const base = `fixed top-4 z-40 transition-opacity duration-300 ${state}`;
  return (
    <>
      <a
        href="#surface"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection("surface", reduced);
        }}
        className={`${base} left-(--pad-x-mobile) rounded-lg bg-sky-top/70 px-3 py-1.5 font-display text-lg font-bold backdrop-blur lg:left-(--pad-x)`}
      >
        {ui.wordmark}
      </a>
      <a
        href={site.links.resume}
        download
        className={`${base} right-(--pad-x-mobile) rounded-full bg-kf-orange px-4 py-2 text-[15px] font-semibold text-sky-top lg:right-[calc(var(--nav-gutter)+8px)]`}
      >
        {ui.resumeButton}
      </a>
    </>
  );
}
