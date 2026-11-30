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
