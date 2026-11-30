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
