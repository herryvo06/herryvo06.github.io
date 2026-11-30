// Downloads gold/github.json from the profile repo's medallion pipeline into src/data/
// (DESIGN.md 8.5, 10.4). The file is validated with the same guard the site uses
// (src/data/schema.ts, loaded through Node's TypeScript type stripping, Node >= 22.18).
// On any failure the committed src/data/github.json is kept, so the build never breaks.
//
// Usage:
//   node scripts/fetch_github_data.mjs                         # from GitHub (default)
//   node scripts/fetch_github_data.mjs --from ../herryvo06/gold/github.json   # local file
//   GITHUB_DATA_URL=https://... node scripts/fetch_github_data.mjs

import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "src/data/github.json");
const DEFAULT_URL = "https://raw.githubusercontent.com/herryvo06/herryvo06/main/gold/github.json";
const TIMEOUT_MS = 10_000;

const log = (msg) => console.log(`fetch_github_data: ${msg}`);

async function load() {
  const i = process.argv.indexOf("--from");
  if (i !== -1 && process.argv[i + 1]) {
    const path = resolve(process.cwd(), process.argv[i + 1]);
    return { source: path, text: await readFile(path, "utf8") };
  }
  const url = process.env.GITHUB_DATA_URL || DEFAULT_URL;
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  return { source: url, text: await res.text() };
}

try {
  const { parseGithubData } = await import(resolve(ROOT, "src/data/schema.ts"));
  const { source, text } = await load();
  const data = parseGithubData(JSON.parse(text));
  if (data.sample) throw new Error("source is sample data, not pipeline output");
  await writeFile(OUT, `${JSON.stringify(data, null, 2)}\n`);
  log(`wrote ${data.calendar.length} days (${data.range.from} → ${data.range.to}) from ${source}`);
} catch (err) {
  log(`kept the committed src/data/github.json (${err instanceof Error ? err.message : err})`);
}
