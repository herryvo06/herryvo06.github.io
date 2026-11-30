import type { ReactNode } from "react";
import { ui } from "../../content/site";
import type { GithubData } from "../../data/schema";

const ICONS: Record<string, ReactNode> = {
  contributions: <path d="M2 12.5 5.5 8l3 3L14 3.5v2L8.5 13l-3-3-2.8 3.5Z" />,
  commits: (
    <path d="M8 5.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6ZM1 7.2h3.2v1.6H1Zm10.8 0H15v1.6h-3.2Z" />
  ),
  pullRequests: (
    <path d="M4 2a1.8 1.8 0 0 1 .8 3.4v5.2a1.8 1.8 0 1 1-1.6 0V5.4A1.8 1.8 0 0 1 4 2Zm6.6.5 1.4 1.4-1.4 1.4V4.6H9.3V3.4h1.3ZM12 7v3.6a1.8 1.8 0 1 1-1.6 0V7Z" />
  ),
  issues: (
    <path d="M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2Zm0 1.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8ZM7.2 5h1.6v3.6H7.2Zm0 4.6h1.6v1.6H7.2Z" />
  ),
  repos: (
    <path d="M3 2.5A1.5 1.5 0 0 1 4.5 1H13v11H5a1 1 0 0 0 0 2h8v1.5H5A2.5 2.5 0 0 1 3 13Zm1.6.1v7.9c.1 0 .3-.1.4-.1h6.4V2.6Z" />
  ),
  stars: <path d="m8 1.6 1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.4l-3.8 2 .7-4.3-3.1-3 4.3-.6Z" />,
};

/** The GitHub stats card (DESIGN.md 8.5): icon, label and tabular number per row. */
export default function StatsPanel({ data }: { data: GithubData }) {
  const t = data.totals;
  const rows = [
    ["contributions", ui.activity.stats.contributions, t.contributions],
    ["commits", ui.activity.stats.commits, t.commits],
    ["pullRequests", ui.activity.stats.pullRequests, t.pullRequests],
    ["issues", ui.activity.stats.issues, t.issues],
    ["repos", ui.activity.stats.repos, t.reposContributedTo],
    ["stars", ui.activity.stats.stars, t.starsEarned],
  ] as const;
  return (
    <section className="glass p-6" aria-labelledby="gh-stats-heading">
      <h3 id="gh-stats-heading" className="text-xl">
        {ui.activity.statsHeading}
      </h3>
      <ul className="m-0 mt-4 list-none divide-y divide-card-border p-0">
        {rows.map(([key, label, value]) => (
          <li key={key} className="flex items-center gap-3 py-2.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              width="16"
              height="16"
              className="shrink-0 text-ink-faint"
              fill="currentColor"
            >
              {ICONS[key]}
            </svg>
            <span className="flex-1 text-[16px] text-ink-muted">{label}</span>
            <span
              className={`tabular font-mono text-[17px] font-semibold ${key === "contributions" ? "text-kf-orange" : "text-ink"}`}
            >
              {value.toLocaleString("en-US")}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
