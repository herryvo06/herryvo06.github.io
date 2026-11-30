# Changelog

## Phase 0 · Reset · 2026-11-30
- Added the Insight Lake `DESIGN.md` and `CLAUDE.md` on branch `insight-lake`.
- Removed the old Sông Lam UI, art, content, tests and OG source.
- Updated dependencies; added GSAP, `@gsap/react` and Bricolage Grotesque; dropped Framer Motion and Fraunces.
- Added night-lake tokens (`src/styles/tokens.css`) wired into Tailwind v4, plus base styles.
- Added the typed content model `src/content/site.ts`, `resume-facts.json` and the 9.2 validation test.
- Updated meta tags and the Pages workflow (Node 22, lint step, data fetch stub).
- Review round: upgraded to Vitest 5 + jest-dom 8; TypeScript 7 type-checks the build (TS 6 kept for ESLint).
- Added `public/img/portrait-400.webp` (12 KB), `portrait-800.webp` (35 KB) and `public/dickson.pdf`.
- Recorded D17 (custom glyphs for tools missing from Simple Icons) and D18 (toolchain) in DESIGN.md.
- Used American spelling ("neighbors") in the SEA case study question.

## Phase 1 · Kingfisher preview · 2026-11-30
- Added `Kingfisher.tsx`: hand-built SVG common kingfisher with 8 rigged parts (body, head, beak, eye, wingL, wingR, tail, feet), gradients for volume and a rim light from above.
- Poses `perched`, `alert`, `dive`, `swim`, `holding` (golden fish clamped in the beak) and `nav`, as data in `kingfisherRig.ts`; GSAP tweens any pose to any other.
- Idle life: blink every 3–6 s, small head tilts, feather shimmer; paused when hidden or off-screen, off under reduced motion.
- `detail="simple"` and `framing="tight"` for the 36 px nav icon.
- Dev-only `/preview` gallery: pose switcher, dive sequence, every pose on dark water and on light, nav icon sizes.
- Added `src/lib/gsap.ts`, `src/lib/useReducedMotion.ts` and kingfisher tests.

## Phase 2 · Fish, rod, lure · 2026-11-30
- `scripts/dickson_roots.py` builds D₄,₁ from the Dickson formula and computes its roots with NumPy into `src/data/dickson.json` (±φ, ±1/φ); tests check |f(r)| < 1e-9 and reciprocal pairs.
- `Fish` in three species (slim, round, long) with rigged tail, dorsal and pectoral fins; swim cycle runs only while visible.
- `GoldenFish` (gold palette, gradient glow) and `DicksonFish` (golden spiral and golden-angle scale texture, halo, drifting light trail).
- `Rod` (tapered bamboo with nodes, guides, cork grip, `bend`) with `rodGeometry` attach points; `Lure` fly in kingfisher colours.
- `/preview`: fish on dark and light, swim toggle, rod bend slider, rod + kingfisher + line + lure composite.

## Phase 3 · Lake and hero · 2026-11-30
- `LakeScene`: night sky with stars, moon glow, treeline and reeds; water in Bronze, Silver and Gold with labelled boundaries; `Ripples`, `LightShafts` (fade by Silver), `Particles` (36: bubbles and Gold plankton); lake bed and the Dickson constellation from `dickson.json`.
- `Hero`: name, rotating facts (typed, paused on hover/focus, announced politely), Download Résumé and Cast me a message CTAs, GitHub/LinkedIn/Email; visible at 1280×720.
- Intro "the kingfisher's dive" per DESIGN.md 6.2: ≤ 4 s, once per session, Skip button + Esc + scroll; off under reduced motion; simplified below 1024 px.
- Interaction: spring lure with a sagging line; fish turn to the lure within 160 units, nibble and swim off; the Dickson fish swims a figure-8 through ±φ, ±1/φ every 20 s for 8 s, dodges up to 22 units, is caught at 28 units, bends the rod, fires `insightlake:caught` and opens the reward dialog; Reveal button for keyboard and reduced motion.
- `/preview?hero` shows the hero full screen.

## Phases 4–8 · Sections (Track C) · 2026-11-30
- Home with seven sections in depth order, scroll-scrubbed water backdrop, DepthNav with the kingfisher icon (pose by layer), mobile depth bar, persistent wordmark and Résumé button, skip link, footer, 404.
- About (portrait with ripple rings, draft bio, float keywords, Catch Log), Experience (hook timeline, Now/Before, résumé-exact disclosures), Tech Stack (8 groups, two tiers, Simple Icons + hand-built glyphs, "Used in" tooltips), Projects (fish cards, ghost card, case-study dialog with hash deep links), Contact (floats, Tackle Box, Catches).
- Activity UI from `github.json` with a schema guard; sample data shows only in dev, production shows "Data refreshing" until the pipeline runs.
- Merged into `insight-lake` after the art branch; art slots replaced with the hero, floats, fish silhouettes and the lake bed; SEA figures added to the case study.

## Phase 9 · Pipeline · 2026-11-30
- Built in `herryvo06/herryvo06` on branch `lake-pipeline` (not part of this repo): Python + DuckDB medallion pipeline, pytest, daily workflow, `bait.yml`, README template, PIPELINE.md. Its Gold output validates against this site's `schema.ts`.

## Phase 10 · GitHub Activity data · 2026-11-30
- `scripts/fetch_github_data.mjs` downloads `gold/github.json` (or `--from` a local file), validates it and keeps the committed copy on failure or sample data.
- Pages workflow rebuilds daily at 07:00 UTC.

## Phase 11 · Polish · 2026-11-30
- Kingfisher favicon; `design/og.svg` → `public/og.png` (1200×630) from the site's own art; sitemap `lastmod`.
- Lighthouse on the production build: desktop 100 / 100 / 100 / 100, mobile 98 / 100 / 100 / 100 (`content-visibility` on below-the-fold sections cut desktop TBT from 320 ms to 20 ms; rotating facts reserve two lines to remove mobile layout shift).
- Hero shows the whole lake as a panorama below 1024 px; hero fades into the page water; lake bed edges feathered.
- Keyboard pass (skip link first, visible focus on every stop, nav `aria-current`), reduced-motion pass (no intro, no running animations), no horizontal scroll at 390, 1280, 1440 and 1920 px, internal and external link check.
- README rewritten with the architecture diagram and the two-repo explanation.
