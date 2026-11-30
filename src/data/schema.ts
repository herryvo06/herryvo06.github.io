/**
 * Schema 9.3 for `github.json` (DESIGN.md 9.3) with a hand-written guard.
 * The guard runs in tests (so CI fails on a bad file) and at runtime (so a bad file shows
 * "Data refreshing" instead of broken numbers). No browser API calls are involved.
 */

export interface DayCount {
  date: string;
  count: number;
}
export interface StreakInfo {
  days: number;
  start: string | null;
  end: string | null;
}
export interface Catch {
  title: string;
  url: string;
  answeredAt: string;
}
export interface LanguageShare {
  name: string;
  pct: number;
}

export interface GithubData {
  schemaVersion: 1;
  /** Optional flag for the committed placeholder file; sample data never ships to visitors. */
  sample?: true;
  generatedAt: string;
  range: { from: string; to: string };
  calendar: DayCount[];
  totals: {
    contributions: number;
    commits: number;
    pullRequests: number;
    issues: number;
    reposContributedTo: number;
    starsEarned: number;
  };
  streaks: { current: StreakInfo; longest: StreakInfo };
  activeDays: { active: number; total: number };
  /** Contributions per weekday. The UI derives its own Sunday-first totals from `calendar`. */
  weekday: number[];
  monthly: { month: string; count: number }[];
  languages: { bySize: LanguageShare[]; byRepo: LanguageShare[] };
  tackleBox: { catches: Catch[]; open: number };
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const MONTH = /^\d{4}-\d{2}$/;

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0;
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const isStr = (v: unknown): v is string => typeof v === "string";
const isDate = (v: unknown): v is string =>
  isStr(v) && DATE.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`));

const dayMs = 86_400_000;
const utc = (d: string) => Date.parse(`${d}T00:00:00Z`);

export class SchemaError extends Error {
  constructor(path: string, message: string) {
    super(`github.json: ${path} ${message}`);
    this.name = "SchemaError";
  }
}

function need(ok: boolean, path: string, message: string): asserts ok {
  if (!ok) throw new SchemaError(path, message);
}

function streak(v: unknown, path: string) {
  need(isObj(v), path, "must be an object");
  need(isInt(v.days), `${path}.days`, "must be a non-negative integer");
  for (const k of ["start", "end"] as const) {
    need(v[k] === null || isDate(v[k]), `${path}.${k}`, "must be a date or null");
  }
  need(
    (v.days === 0) === (v.start === null),
    path,
    "start/end must be null exactly when days is 0",
  );
}

function languages(v: unknown, path: string) {
  need(Array.isArray(v), path, "must be an array");
  v.forEach((l, i) => {
    need(isObj(l) && isStr(l.name) && l.name !== "", `${path}[${i}].name`, "must be a string");
    need(isNum(l.pct) && l.pct >= 0 && l.pct <= 100, `${path}[${i}].pct`, "must be 0-100");
  });
}

/** Throws a `SchemaError` naming the first bad field; otherwise returns the typed data. */
export function parseGithubData(raw: unknown): GithubData {
  need(isObj(raw), "$", "must be an object");
  need(raw.schemaVersion === 1, "schemaVersion", "must be 1");
  need(raw.sample === undefined || raw.sample === true, "sample", "must be true when present");
  need(
    isStr(raw.generatedAt) && !Number.isNaN(Date.parse(raw.generatedAt)),
    "generatedAt",
    "must be an ISO timestamp",
  );

  need(
    isObj(raw.range) && isDate(raw.range.from) && isDate(raw.range.to),
    "range",
    "needs from/to dates",
  );
  const { from, to } = raw.range as { from: string; to: string };
  need(from <= to, "range", "from must not be after to");

  need(Array.isArray(raw.calendar), "calendar", "must be an array");
  need(
    raw.calendar.length === (utc(to) - utc(from)) / dayMs + 1,
    "calendar",
    "must have one entry per day in range",
  );
  raw.calendar.forEach((d: unknown, i: number) => {
    need(isObj(d) && isDate(d.date) && isInt(d.count), `calendar[${i}]`, "needs date and count");
    need(
      utc(d.date as string) === utc(from) + i * dayMs,
      `calendar[${i}].date`,
      "must be consecutive from range.from",
    );
  });

  need(isObj(raw.totals), "totals", "must be an object");
  for (const k of [
    "contributions",
    "commits",
    "pullRequests",
    "issues",
    "reposContributedTo",
    "starsEarned",
  ]) {
    need(isInt(raw.totals[k]), `totals.${k}`, "must be a non-negative integer");
  }

  need(isObj(raw.streaks), "streaks", "must be an object");
  streak(raw.streaks.current, "streaks.current");
  streak(raw.streaks.longest, "streaks.longest");

  need(
    isObj(raw.activeDays) && isInt(raw.activeDays.active) && isInt(raw.activeDays.total),
    "activeDays",
    "needs active and total",
  );
  need(
    (raw.activeDays.active as number) <= (raw.activeDays.total as number),
    "activeDays",
    "active exceeds total",
  );

  need(
    Array.isArray(raw.weekday) && raw.weekday.length === 7 && raw.weekday.every(isInt),
    "weekday",
    "must be 7 integers",
  );

  need(Array.isArray(raw.monthly), "monthly", "must be an array");
  raw.monthly.forEach((m: unknown, i: number) => {
    need(
      isObj(m) && isStr(m.month) && MONTH.test(m.month) && isInt(m.count),
      `monthly[${i}]`,
      "needs month and count",
    );
  });

  need(isObj(raw.languages), "languages", "must be an object");
  languages(raw.languages.bySize, "languages.bySize");
  languages(raw.languages.byRepo, "languages.byRepo");

  need(isObj(raw.tackleBox), "tackleBox", "must be an object");
  need(isInt(raw.tackleBox.open), "tackleBox.open", "must be a non-negative integer");
  need(Array.isArray(raw.tackleBox.catches), "tackleBox.catches", "must be an array");
  raw.tackleBox.catches.forEach((c: unknown, i: number) => {
    const p = `tackleBox.catches[${i}]`;
    need(isObj(c) && isStr(c.title) && c.title !== "", `${p}.title`, "must be a non-empty string");
    need(isStr(c.url) && c.url.startsWith("https://"), `${p}.url`, "must be an https URL");
    need(
      isStr(c.answeredAt) && !Number.isNaN(Date.parse(c.answeredAt)),
      `${p}.answeredAt`,
      "must be a date",
    );
  });

  return raw as unknown as GithubData;
}
