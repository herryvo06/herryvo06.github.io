import { useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { ui, type Site } from "../../content/site";

type Project = Site["projects"][number];

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h3 className="depth-tag mb-3 text-metal-gold">{title}</h3>
      {children}
    </section>
  );
}

/**
 * Full-screen case study sheet (DESIGN.md 8.6): focus-trapped, Esc closes, focus returns to the
 * element that opened it. The URL hash is managed by the parent.
 */
export default function CaseStudyDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const sheet = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const cs = project.caseStudy;
  const d = ui.projects.dialog;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      // Deep links have no opener; fall back to the project's own card button.
      const target =
        opener && opener !== document.body && document.contains(opener)
          ? opener
          : document.querySelector<HTMLElement>(`[data-case-trigger="${project.id}"]`);
      target?.focus();
    };
  }, [project.id]);

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== "Tab" || !sheet.current) return;
    const items = [...sheet.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !sheet.current.contains(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !sheet.current.contains(active))) {
      e.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <div
      ref={sheet}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-[90] overflow-y-auto bg-water-gold text-ink"
    >
      <div className="mx-auto max-w-3xl px-(--pad-x-mobile) py-16 lg:px-8">
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          className="fixed top-4 right-4 rounded-full border border-card-border bg-sky-top px-4 py-2 text-[15px] hover:border-kf-blue"
        >
          {d.close} <span aria-hidden="true">✕</span>
        </button>
        <p className="depth-tag">
          {ui.projects.depthEmoji[project.depth]} {ui.projects.depthNames[project.depth]}
        </p>
        <h2 id="case-study-title" className="mt-2 text-4xl lg:text-5xl">
          {project.name}
        </h2>
        <p className="mt-3 font-display text-2xl font-bold text-metal-gold">{project.weight}</p>

        <Block title={d.question}>
          <p>{cs.question}</p>
        </Block>
        <Block title={d.data}>
          <p>{cs.data}</p>
        </Block>
        <Block title={d.approach}>
          <ol
            aria-label={d.diagram}
            className="m-0 mb-4 flex list-none flex-wrap items-stretch gap-2 p-0 text-[15px]"
          >
            {cs.diagram.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <span className="rounded-lg border border-card-border bg-card px-3 py-2">
                  {step}
                </span>
                {i < cs.diagram.length - 1 && (
                  <span aria-hidden="true" className="text-kf-blue">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
          <p>{cs.approach}</p>
        </Block>
        <Block title={d.result}>
          <ul className="list-disc space-y-2 pl-5 marker:text-metal-gold">
            {cs.result.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          {cs.figures.length > 0 && (
            <div aria-label={d.figures} role="group" className="mt-6 grid gap-4">
              {cs.figures.map((f) => (
                <figure key={f.src} className="m-0">
                  <img
                    src={f.src}
                    alt={f.alt}
                    loading="lazy"
                    className="w-full rounded-xl border border-card-border"
                  />
                </figure>
              ))}
            </div>
          )}
        </Block>
        <Block title={d.change}>
          <p>{cs.change}</p>
        </Block>

        <div className="mt-10 flex flex-wrap gap-3">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...(l.href.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="rounded-full border border-kf-blue/60 px-5 py-2.5 text-kf-blue hover:bg-kf-blue/10"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
