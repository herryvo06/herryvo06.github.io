import { useId, useState } from "react";
import { site, ui } from "../../content/site";
import { useReducedMotion } from "../../lib/useReducedMotion";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

type Role = (typeof site.experience)[number];

function RoleCard({ role }: { role: Role }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const panelId = useId();
  return (
    <div className="relative pl-10 lg:pl-14">
      {/* The hook on the line. */}
      <span
        aria-hidden="true"
        className="absolute top-8 left-[3px] h-3.5 w-3.5 rounded-full border-2 border-metal-bronze bg-sky-top lg:left-[11px]"
      />
      <article className="glass p-7 lg:p-8">
        <h4 className="text-xl font-bold lg:text-2xl">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((o) => !o)}
            className="flex w-full items-start justify-between gap-4 text-left"
          >
            <span>{role.title}</span>
            <span
              aria-hidden="true"
              className={`mt-1.5 shrink-0 text-kf-blue ${reduced ? "" : "transition-transform"} ${open ? "rotate-180" : ""}`}
            >
              ▾
            </span>
            <span className="sr-only">
              {open ? ui.experience.hideDetails : ui.experience.showDetails}
            </span>
          </button>
        </h4>
        <p className="mt-1 text-ink-muted">
          {role.org}
          {role.advisor && (
            <>
              {" · "}
              {ui.experience.advisor} {role.advisor}
            </>
          )}
        </p>
        <p className="tabular mt-1 font-mono text-[14px] text-ink-muted">
          {role.dates} · {role.location}
        </p>
        <p className="mt-4 text-ink">{role.highlight}</p>
        <ul
          aria-label={ui.experience.stackLabel}
          className="mt-4 flex list-none flex-wrap gap-2 p-0"
        >
          {role.stack.map((s) => (
            <li
              key={s}
              className="rounded-full border border-card-border px-3 py-1 font-mono text-[13px] text-ink-muted"
            >
              {s}
            </li>
          ))}
        </ul>
        <div
          id={panelId}
          inert={!open}
          className={`grid ${reduced ? "" : "transition-[grid-template-rows] duration-300 ease-out"} ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="mt-5 list-disc space-y-3 pl-5 text-[16px] text-ink-muted marker:text-metal-bronze">
              {role.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}

function Group({
  group,
  label,
  startIndex,
}: {
  group: Role["group"];
  label: string;
  startIndex: number;
}) {
  const roles = site.experience.filter((r) => r.group === group);
  return (
    <div>
      <h3 className="mb-5 pl-10 font-mono text-[14px] tracking-(--tracking-tag) text-metal-bronze uppercase lg:pl-14">
        {label}
      </h3>
      <ul className="m-0 list-none space-y-6 p-0">
        {roles.map((role, i) => (
          <li key={role.title}>
            <Reveal index={startIndex + i}>
              <RoleCard role={role} />
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Experience · 05m · Bronze (DESIGN.md 8.3): a fishing line, one hook per role, Now and Before. */
export default function Experience() {
  return (
    <Section id="experience">
      <div className="relative space-y-12">
        <span
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-[9px] w-[1.5px] bg-linear-to-b from-metal-bronze to-metal-silver lg:left-[17px]"
        />
        <Group group="now" label={ui.experience.now} startIndex={0} />
        <Group group="before" label={ui.experience.before} startIndex={0} />
      </div>
    </Section>
  );
}
