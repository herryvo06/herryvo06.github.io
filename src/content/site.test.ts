import { site } from "./site";
import resumeFacts from "./resume-facts.json";

/** Every string in the content tree, with its path for readable failures. */
function strings(value: unknown, path = "site"): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => strings(v, `${path}[${i}]`));
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([k, v]) => strings(v, `${path}.${k}`));
  return [];
}

describe("site content (DESIGN.md 9.2)", () => {
  const all = strings(site);

  it("has no empty strings", () => {
    expect(all.filter(([, s]) => s.trim() === "").map(([p]) => p)).toEqual([]);
  });

  it("has no TODO, lorem or xxx text", () => {
    expect(all.filter(([, s]) => /todo|lorem|xxx/i.test(s)).map(([p]) => p)).toEqual([]);
  });

  it("uses only https://, mailto: or / URLs", () => {
    const urls = [
      site.meta.url,
      site.meta.ogImage,
      ...Object.values(site.links),
      ...site.projects.flatMap((p) => [
        ...p.links.map((l) => l.href),
        ...p.caseStudy.figures.map((f) => f.src),
      ]),
    ];
    for (const url of urls) expect(url).toMatch(/^(https:\/\/|mailto:|\/)/);
  });

  it("matches the résumé for experience titles, orgs and dates", () => {
    expect(site.experience.map(({ title, org, dates }) => ({ title, org, dates }))).toEqual(
      resumeFacts.experience,
    );
  });

  it("has exactly the 8 stack groups from 8.4", () => {
    expect(site.stack.map((g) => g.group)).toEqual([
      "Data Warehouse",
      "Data Lakehouse",
      "Data Processing & Transformation",
      "Data Integration & Reverse ETL",
      "Orchestration",
      "BI & Analytics",
      "DevOps & Cloud",
      "AI Tooling",
    ]);
  });

  it("has 7 nav entries in depth order", () => {
    expect(site.nav.map((n) => n.id)).toEqual([
      "surface",
      "about",
      "experience",
      "stack",
      "activity",
      "projects",
      "contact",
    ]);
  });
});
