import sample from "./github.json";
import { resolveActivity } from "./activityState";
import { SchemaError, parseGithubData } from "./schema";
import { computeStreaks, weekdayTotals } from "../lib/streaks";

const clone = () => structuredClone(sample) as unknown as Record<string, unknown>;

describe("github.json schema guard (DESIGN.md 9.3)", () => {
  it("accepts the committed file", () => {
    expect(() => parseGithubData(sample)).not.toThrow();
  });

  it("labels the committed placeholder as sample data", () => {
    expect(sample.sample).toBe(true);
  });

  it("keeps the committed file internally consistent", () => {
    const data = parseGithubData(sample);
    const sum = data.calendar.reduce((n, d) => n + d.count, 0);
    expect(data.totals.contributions).toBe(sum);
    expect(data.streaks).toEqual(computeStreaks(data.calendar));
    expect(data.weekday).toEqual(weekdayTotals(data.calendar));
    expect(data.monthly.reduce((n, m) => n + m.count, 0)).toBe(sum);
    expect(data.activeDays.total).toBe(data.calendar.length);
  });

  it.each([
    ["schemaVersion", (d: Record<string, unknown>) => (d.schemaVersion = 2)],
    ["generatedAt", (d: Record<string, unknown>) => (d.generatedAt = "yesterday")],
    ["calendar", (d: Record<string, unknown>) => (d.calendar = (d.calendar as unknown[]).slice(1))],
    ["totals", (d: Record<string, unknown>) => delete d.totals],
    ["weekday", (d: Record<string, unknown>) => (d.weekday = [1, 2])],
    ["sample", (d: Record<string, unknown>) => (d.sample = "yes")],
    [
      "tackleBox.catches[0].url",
      (d: Record<string, unknown>) =>
        (d.tackleBox = {
          open: 0,
          catches: [{ title: "x", url: "http://x", answeredAt: "2026-01-02" }],
        }),
    ],
  ])("rejects a bad %s", (path, mutate) => {
    const bad = clone();
    mutate(bad);
    expect(() => parseGithubData(bad)).toThrow(SchemaError);
    expect(() => parseGithubData(bad)).toThrow(path);
  });
});

describe("activity state (DESIGN.md 8.5 empty/stale)", () => {
  const day = 86_400_000;
  const real = (generatedAt: string) => ({ ...clone(), sample: undefined, generatedAt });

  it("shows fresh real data", () => {
    const now = new Date("2026-11-30T12:00:00Z");
    expect(resolveActivity(real("2026-11-30T06:00:00Z"), now, false).status).toBe("ok");
  });

  it("shows Data refreshing when data is older than 7 days", () => {
    const gen = "2026-11-30T06:00:00Z";
    const at = (days: number) => new Date(Date.parse(gen) + days * day);
    expect(resolveActivity(real(gen), at(7), false).status).toBe("ok");
    expect(resolveActivity(real(gen), at(7.01), false).status).toBe("refreshing");
  });

  it("shows Data refreshing when the file is missing or invalid", () => {
    const now = new Date("2026-11-30T12:00:00Z");
    expect(resolveActivity(undefined, now, false).status).toBe("refreshing");
    expect(resolveActivity({ schemaVersion: 1 }, now, false).status).toBe("refreshing");
  });

  it("never shows sample data in production, only in dev", () => {
    const now = new Date("2027-06-01T00:00:00Z");
    expect(resolveActivity(sample, now, false).status).toBe("refreshing");
    expect(resolveActivity(sample, now, true).status).toBe("sample");
  });
});
