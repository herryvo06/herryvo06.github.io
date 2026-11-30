import { useId } from "react";
import { site, ui } from "../../content/site";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import ToolIcon from "../ui/ToolIcon";

type Tool = (typeof site.stack)[number]["tools"][number];

function Badge({ tool }: { tool: Tool }) {
  const tipId = useId();
  const heavy = tool.tier === "heavy";
  const tipped = !!tool.usedIn?.length;
  return (
    <li className="group relative">
      <span
        tabIndex={tipped ? 0 : undefined}
        aria-describedby={tipped ? tipId : undefined}
        className={`flex items-center rounded-full border ${
          heavy
            ? "gap-3 border-kf-blue/50 bg-kf-blue/10 px-5 py-2.5 text-[17px] font-semibold text-ink shadow-[0_0_18px_-4px_var(--kf-blue)]"
            : "gap-2 border-card-border px-3.5 py-1.5 text-[15px] text-ink-muted"
        }`}
      >
        <ToolIcon
          icon={tool.icon}
          className={heavy ? "h-6 w-6 text-kf-blue" : "h-[18px] w-[18px] text-ink-faint"}
        />
        {tool.name}
        <span className="sr-only"> {heavy ? ui.stack.srHeavy : ui.stack.srRegular}</span>
      </span>
      {tipped && (
        <span
          id={tipId}
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-max max-w-64 -translate-x-1/2 rounded-lg border border-card-border bg-sky-top px-3 py-2 text-[14px] text-ink opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100"
        >
          {ui.stack.usedIn} {tool.usedIn!.join(", ")}
        </span>
      )}
    </li>
  );
}

/** Tech Stack & Ecosystem · 08m (DESIGN.md 8.4): eight glass rows, two tiers of badges. */
export default function TechStack() {
  return (
    <Section id="stack">
      <p aria-hidden="true" className="mb-6 flex gap-6 font-mono text-[14px] text-ink-muted">
        <span>
          <span className="text-kf-blue">●</span> {ui.stack.legendHeavy}
        </span>
        <span>○ {ui.stack.legendRegular}</span>
      </p>
      <ul aria-label={ui.stack.groupsLabel} className="m-0 list-none space-y-4 p-0">
        {site.stack.map((group, i) => {
          const tools = group.tools.filter((t) => t.enabled);
          if (tools.length === 0) return null;
          return (
            <li key={group.group}>
              <Reveal index={i}>
                <div className="glass grid items-center gap-4 p-5 lg:grid-cols-[280px_1fr] lg:gap-8 lg:px-8">
                  <h3 className="flex items-center gap-3 text-xl">
                    <span aria-hidden="true" className="text-2xl">
                      {group.emoji}
                    </span>
                    {group.group}
                  </h3>
                  <ul className="m-0 flex list-none flex-wrap items-center gap-3 p-0">
                    {tools.map((tool) => (
                      <Badge key={tool.name} tool={tool} />
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
