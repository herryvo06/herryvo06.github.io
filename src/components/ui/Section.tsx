import type { ReactNode } from "react";
import { ui } from "../../content/site";
import DepthTag from "./DepthTag";

export type SectionId = keyof typeof ui.sections;

/**
 * Page section shell (DESIGN.md 4.3, 7): at least one viewport tall, content centred, 88 px right
 * gutter for the depth nav on desktop, depth tag above the heading.
 */
export default function Section({
  id,
  children,
  className = "",
}: {
  id: SectionId;
  children?: ReactNode;
  className?: string;
}) {
  const { tag, heading } = ui.sections[id];
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      // Below-the-fold sections skip style, layout and paint until they near the viewport.
      className="relative flex min-h-screen scroll-mt-0 items-center py-20 [contain-intrinsic-size:auto_900px] [content-visibility:auto] lg:pr-(--nav-gutter) max-lg:min-h-0"
    >
      <div
        className={`mx-auto w-full max-w-(--container-content) px-(--pad-x-mobile) lg:px-(--pad-x) ${className}`}
      >
        <header className="mb-10">
          <DepthTag>{tag}</DepthTag>
          <h2 id={`${id}-heading`} className="mt-2 text-h2 max-lg:text-[36px]">
            {heading}
          </h2>
        </header>
        {children}
      </div>
    </section>
  );
}
