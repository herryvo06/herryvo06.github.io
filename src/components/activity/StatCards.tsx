import { useId, useState } from "react";
import { ui } from "../../content/site";
import type { GithubData, StreakInfo } from "../../data/schema";
import { formatMonth, formatRange, weekdayTotals } from "../../lib/streaks";
import { useReducedMotion } from "../../lib/useReducedMotion";

const days = (n: number) => `${n} ${n === 1 ? ui.activity.dayOne : ui.activity.dayMany}`;

function Stat({ label, value, range }: { label: string; value: string; range?: string }) {
  return (
    <div className="glass p-5">
      <p className="depth-tag">{label}</p>
      <p className="tabular mt-2 font-display text-3xl font-bold">{value}</p>
      {range ? <p className="tabular mt-1 font-mono text-[13px] text-ink-muted">{range}</p> : null}
    </div>
  );
}

const streakStat = (label: string, s: StreakInfo) => (
  <Stat label={label} value={days(s.days)} range={formatRange(s.start, s.end)} />
);

/** Streak and active-day cards, legend and the "Weekly rhythm and monthly numbers" disclosure. */
export default function StatCards({ data }: { data: GithubData }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const panelId = useId();
  const weekdays = weekdayTotals(data.calendar);
  const max = Math.max(1, ...weekdays);

  return (
    <div className="mt-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {streakStat(ui.activity.currentStreak, data.streaks.current)}
        {streakStat(ui.activity.longestStreak, data.streaks.longest)}
        <Stat
          label={ui.activity.activeDays}
          value={`${data.activeDays.active} / ${data.activeDays.total}`}
        />
      </div>

      <div className="mt-5 flex items-center gap-2 font-mono text-[13px] text-ink-muted">
        <span>{ui.activity.less}</span>
        {["#163a55", "#1f6b82", "#18b4f0", "#ff7a1f"].map((c) => (
          <span
            key={c}
            aria-hidden="true"
            className="h-3.5 w-3.5 rounded-[3px]"
            style={{ background: c }}
          />
        ))}
        <span>{ui.activity.more}</span>
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="mt-5 flex items-center gap-2 text-[16px] text-kf-blue"
      >
        <span
          aria-hidden="true"
          className={reduced ? "" : "transition-transform"}
          style={{ rotate: open ? "90deg" : "0deg" }}
        >
          ▸
        </span>
        {ui.activity.rhythmToggle}
      </button>
      <div
        id={panelId}
        inert={!open}
        className={`grid ${reduced ? "" : "transition-[grid-template-rows] duration-300 ease-out"} ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="grid gap-6 pt-4 sm:grid-cols-2">
            <div>
              <h4 className="depth-tag mb-3">{ui.activity.weekdayHeading}</h4>
              <ul className="m-0 flex h-28 list-none items-end gap-2 p-0">
                {weekdays.map((n, i) => (
                  <li
                    key={ui.activity.weekdays[i]}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                  >
                    <span className="tabular font-mono text-[11px] text-ink-muted">{n}</span>
                    <span
                      className="w-full rounded-t bg-kf-blue"
                      style={{ height: `${Math.max(2, (n / max) * 70)}%` }}
                    />
                    <span className="font-mono text-[11px] text-ink-faint">
                      {ui.activity.weekdays[i]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <table className="w-full text-left text-[14px]">
              <caption className="depth-tag mb-3 text-left">{ui.activity.monthlyHeading}</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">{ui.activity.colMonth}</th>
                  <th scope="col">{ui.activity.colCount}</th>
                </tr>
              </thead>
              <tbody>
                {data.monthly.map((m) => (
                  <tr key={m.month} className="border-t border-card-border">
                    <th scope="row" className="py-1 font-normal text-ink-muted">
                      {formatMonth(m.month)}
                    </th>
                    <td className="tabular py-1 text-right font-mono">{m.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
