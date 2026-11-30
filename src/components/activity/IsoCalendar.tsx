import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ui } from "../../content/site";
import type { GithubData } from "../../data/schema";
import { capFor, heightOf, layoutCells, levelOf, project, type Cell } from "../../lib/iso";
import { formatDate, formatMonth } from "../../lib/streaks";
import { useReducedMotion } from "../../lib/useReducedMotion";

const SIZE = 11;
const MAX_H = 44;

/** Colour ramp (DESIGN.md 8.5): empty silver water, surface teal, kingfisher blue, kingfisher orange. */
const RAMP = ["#163a55", "#1f6b82", "#18b4f0", "#ff7a1f"] as const;

/** Darkens a #rrggbb colour for the two side faces of a block. */
function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) =>
    Math.round(v * f)
      .toString(16)
      .padStart(2, "0");
  return `#${c((n >> 16) & 255)}${c((n >> 8) & 255)}${c(n & 255)}`;
}
const SHADES = RAMP.map((hex) => ({ top: hex, left: shade(hex, 0.72), right: shade(hex, 0.5) }));

const label = (c: Cell) =>
  `${formatDate(c.date)} · ${c.count} ${c.count === 1 ? ui.activity.contributionOne : ui.activity.contributionMany}`;

/** Isometric 3D contribution calendar in plain SVG, no 3D library (DESIGN.md 8.5). */
export default function IsoCalendar({ data }: { data: GithubData }) {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(() => typeof IntersectionObserver === "undefined");
  const [cursor, setCursor] = useState<number | null>(null);

  const { cells, cap, vb, months } = useMemo(() => {
    const cells = layoutCells(data.calendar);
    const cap = capFor(data.calendar);
    const { hw, hh } = project(0, 0, SIZE);
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const c of cells) {
      const p = project(c.week, c.day, SIZE);
      minX = Math.min(minX, p.x - hw);
      maxX = Math.max(maxX, p.x + hw);
      minY = Math.min(minY, p.y - hh - MAX_H);
      maxY = Math.max(maxY, p.y + hh);
    }
    // Room for the month labels along the front edge.
    const vb = { x: minX - 44, y: minY - 6, w: maxX - minX + 50, h: maxY - minY + 34 };
    const seen = new Set<string>();
    const months = cells
      .filter((c) => {
        const m = c.date.slice(0, 7);
        if (seen.has(m)) return false;
        seen.add(m);
        return true;
      })
      .map((c) => ({ month: c.date.slice(0, 7), ...project(c.week, 6, SIZE), week: c.week }));
    return { cells, cap, vb, months };
  }, [data.calendar]);

  // Blocks rise in once, the first time the calendar scrolls into view.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || inView || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView]);

  const ordered = useMemo(
    () => [...cells].sort((a, b) => a.week + a.day - (b.week + b.day) || a.day - b.day),
    [cells],
  );

  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    const step: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: 7,
      ArrowUp: -7,
    };
    let next: number | null = null;
    if (e.key in step) next = (cursor ?? 0) + step[e.key];
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = cells.length - 1;
    if (next === null) return;
    e.preventDefault();
    setCursor(Math.min(cells.length - 1, Math.max(0, next)));
  };

  const active = cursor === null ? null : cells[cursor];
  const tip = active ? project(active.week, active.day, SIZE) : null;
  const tipH = active ? heightOf(active.count, cap, MAX_H) : 0;

  return (
    <div ref={wrapRef} className="relative">
      <svg
        viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
        role="group"
        aria-label={ui.activity.calendarLabel}
        tabIndex={0}
        onKeyDown={onKey}
        onFocus={() => setCursor((c) => c ?? cells.length - 1)}
        onBlur={() => setCursor(null)}
        onPointerLeave={() => setCursor(null)}
        className="iso-calendar block h-auto w-full"
        data-in={inView || reduced ? "true" : "false"}
        data-animate={reduced ? "false" : "true"}
      >
        {ordered.map((c) => {
          const { x, y, hw, hh } = project(c.week, c.day, SIZE);
          const h = heightOf(c.count, cap, MAX_H);
          const s = SHADES[levelOf(c.count, cap)];
          return (
            <g
              key={c.date}
              className="iso-day"
              style={{ ["--d" as string]: `${c.week * 14}ms` }}
              onPointerEnter={() => setCursor(c.index)}
              data-date={c.date}
              data-count={c.count}
            >
              <polygon
                points={`${x - hw},${y - h} ${x},${y + hh - h} ${x},${y + hh} ${x - hw},${y}`}
                fill={s.left}
              />
              <polygon
                points={`${x},${y + hh - h} ${x + hw},${y - h} ${x + hw},${y} ${x},${y + hh}`}
                fill={s.right}
              />
              <polygon
                points={`${x},${y - hh - h} ${x + hw},${y - h} ${x},${y + hh - h} ${x - hw},${y - h}`}
                fill={s.top}
              />
            </g>
          );
        })}
        {active && tip && (
          <polygon
            aria-hidden="true"
            pointerEvents="none"
            points={`${tip.x},${tip.y - tip.hh - tipH} ${tip.x + tip.hw},${tip.y - tipH} ${tip.x},${tip.y + tip.hh - tipH} ${tip.x - tip.hw},${tip.y - tipH}`}
            fill="none"
            stroke="#eaf3f8"
            strokeWidth="1.5"
          />
        )}
        <g aria-hidden="true" fontFamily="var(--font-mono)" fontSize="7" fill="var(--ink-muted)">
          {months.map((m) => (
            <text key={m.month} x={m.x - 8} y={m.y + m.hh + 9} textAnchor="end">
              {formatMonth(m.month)}
            </text>
          ))}
        </g>
      </svg>

      {active && tip && (
        <div
          role="presentation"
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg border border-card-border bg-sky-top px-3 py-1.5 font-mono text-[13px] whitespace-nowrap text-ink"
          style={{
            left: `${((tip.x - vb.x) / vb.w) * 100}%`,
            top: `${((tip.y - tip.hh - tipH - vb.y) / vb.h) * 100}%`,
          }}
        >
          {label(active)}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {active ? label(active) : ""}
      </p>

      {/* Visually hidden alternative: month by month totals (DESIGN.md 8.5). */}
      <table className="sr-only">
        <caption>{ui.activity.calendarTable}</caption>
        <thead>
          <tr>
            <th scope="col">{ui.activity.colMonth}</th>
            <th scope="col">{ui.activity.colCount}</th>
          </tr>
        </thead>
        <tbody>
          {data.monthly.map((m) => (
            <tr key={m.month}>
              <th scope="row">{formatMonth(m.month)}</th>
              <td>{m.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
