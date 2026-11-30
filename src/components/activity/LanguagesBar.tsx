import { useState } from "react";
import { ui } from "../../content/site";
import type { GithubData } from "../../data/schema";

/** Palette-only colours; every segment is also named with its percentage in the legend. */
const COLORS = [
  "var(--kf-blue)",
  "var(--kf-orange)",
  "var(--metal-silver)",
  "var(--kf-blue-deep)",
  "var(--metal-bronze)",
  "var(--ink-muted)",
  "var(--ink-faint)",
];

/** Top languages: one stacked bar and a legend, with a By size / By repo toggle (DESIGN.md 8.5). */
export default function LanguagesBar({ data }: { data: GithubData }) {
  const [mode, setMode] = useState<"bySize" | "byRepo">("bySize");
  const langs = data.languages[mode];
  return (
    <section className="glass p-6" aria-labelledby="gh-lang-heading">
      <div className="flex items-center justify-between gap-3">
        <h3 id="gh-lang-heading" className="text-xl">
          {ui.activity.languagesHeading}
        </h3>
        <div className="flex gap-1 rounded-full border border-card-border p-1 text-[13px]">
          {(["bySize", "byRepo"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`rounded-full px-3 py-1 ${mode === m ? "bg-kf-blue text-sky-top" : "text-ink-muted"}`}
            >
              {ui.activity[m]}
            </button>
          ))}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="mt-5 flex h-3 w-full overflow-hidden rounded-full bg-water-silver"
      >
        {langs.map((l, i) => (
          <span
            key={l.name}
            style={{ width: `${l.pct}%`, background: COLORS[i % COLORS.length] }}
          />
        ))}
      </div>
      <ul className="m-0 mt-4 grid list-none grid-cols-2 gap-x-4 gap-y-2 p-0 text-[15px]">
        {langs.map((l, i) => (
          <li key={l.name} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ background: COLORS[i % COLORS.length] }}
            />
            <span className="truncate text-ink">{l.name}</span>
            <span className="tabular ml-auto font-mono text-ink-muted">{l.pct.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
