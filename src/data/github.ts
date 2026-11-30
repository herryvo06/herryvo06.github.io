import { resolveActivity, type ActivityState } from "./activityState";

/**
 * `github.json` is optional at build time: `import.meta.glob` yields nothing when the file is
 * missing, which resolves to "Data refreshing" instead of breaking the build.
 */
const files = import.meta.glob("./github.json", { eager: true, import: "default" });

export function loadActivity(now: Date = new Date()): ActivityState {
  return resolveActivity(files["./github.json"], now, import.meta.env.DEV);
}
