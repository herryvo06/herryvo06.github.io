import { useState } from "react";
import { site, ui } from "../../content/site";
import { loadActivity } from "../../data/github";
import type { ActivityState } from "../../data/activityState";
import { formatDate, relativeTime } from "../../lib/streaks";
import IsoCalendar from "../activity/IsoCalendar";
import LanguagesBar from "../activity/LanguagesBar";
import StatCards from "../activity/StatCards";
import StatsPanel from "../activity/StatsPanel";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

function refreshedLabel(generatedAt: string, now: Date): string {
  const rel = relativeTime(generatedAt, now);
  if (rel.unit === "now") return ui.activity.refreshed.now;
  const [one, many] = ui.activity.refreshed[rel.unit];
  return rel.n === 1 ? one : many.replace("{n}", String(rel.n));
}

/** GitHub Activity 2026 · 12m · Silver (DESIGN.md 8.5). Renders from `github.json` only. */
export default function Activity({ state: given }: { state?: ActivityState }) {
  const [loaded] = useState(() => ({ state: loadActivity(), now: new Date() }));
  const state = given ?? loaded.state;
  const now = loaded.now;

  if (state.status === "refreshing") {
    return (
      <Section id="activity">
        <div className="glass flex flex-wrap items-center justify-between gap-4 p-8">
          <p role="status" className="font-display text-2xl">
            {ui.activity.refreshing}
          </p>
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            className="text-kf-blue underline-offset-4 hover:underline"
          >
            {ui.activity.viewOnGithub}
          </a>
        </div>
      </Section>
    );
  }

  const { data } = state;
  return (
    <Section id="activity">
      <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-ink-muted">
        {state.status === "sample" && (
          <span className="rounded-full border border-kf-orange px-3 py-0.5 font-mono text-[13px] text-kf-orange">
            {ui.activity.sampleBadge}
          </span>
        )}
        <span>{refreshedLabel(data.generatedAt, now)}</span>
        <a
          href={site.links.github}
          target="_blank"
          rel="noreferrer"
          className="text-kf-blue underline-offset-4 hover:underline"
        >
          {ui.activity.viewOnGithub}
        </a>
      </div>
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
        <Reveal>
          <div className="glass p-6 lg:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p className="tabular font-display text-2xl font-bold lg:text-3xl">
                {data.totals.contributions.toLocaleString("en-US")}{" "}
                {ui.activity.contributionsSuffix}
              </p>
              <p className="tabular font-mono text-[14px] text-ink-muted">
                {formatDate(data.range.from)} – {formatDate(data.range.to)}
              </p>
            </div>
            <div className="mt-4">
              <IsoCalendar data={data} />
            </div>
            <StatCards data={data} />
          </div>
        </Reveal>
        <Reveal index={1} className="space-y-6">
          <StatsPanel data={data} />
          <LanguagesBar data={data} />
          <p className="text-[14px] text-ink-faint">{ui.activity.footnote}</p>
        </Reveal>
      </div>
    </Section>
  );
}
