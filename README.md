# herryvo06.github.io · "The Insight Lake"

The portfolio of **Herry Vo**, Math + CS at Knox College, looking for Summer 2027 Data Engineering internships.

**Live site:** https://herryvo06.github.io · **Résumé:** https://herryvo06.github.io/resume.pdf

The site is a night lake in cross-section. Its depth is the medallion architecture: shallow **Bronze** (raw data), mid-lake **Silver** (cleaned), deep **Gold** (insight). A kingfisher, the most precise fisher in nature, dives through the layers; scrolling the page is the dive. The rarest golden fish swims along the real roots of a Dickson polynomial from my research (±φ, ±1/φ), and catching it opens that story.

`DESIGN.md` is the full spec; `CLAUDE.md` holds the working rules.

## Two repos, one pipeline

The site runs on the architecture it illustrates. The GitHub Activity section is built from a real medallion pipeline in my profile repo, [herryvo06/herryvo06](https://github.com/herryvo06/herryvo06):

```
              herryvo06/herryvo06 (profile repo)                        herryvo06.github.io (this repo)
 ┌───────────────────────────────────────────────────────────┐  ┌──────────────────────────────────────────┐
 │ GitHub GraphQL + REST                                     │  │                                          │
 │        │  daily 06:00 UTC (GitHub Actions)                │  │  daily 07:00 UTC (GitHub Actions)        │
 │        ▼                                                  │  │                                          │
 │ BRONZE  bronze/<date>/*.json   raw responses, never edited │  │  scripts/fetch_github_data.mjs           │
 │        ▼                                                  │  │    downloads gold/github.json,           │
 │ SILVER  silver/*.parquet       DuckDB: typed, deduped      │  │    validates it (src/data/schema.ts),    │
 │        ▼                                                  │  │    keeps the committed copy on failure   │
 │ GOLD    gold/github.json       DuckDB SQL: metrics  ──────┼─▶│  lint → test → build → GitHub Pages      │
 │        └─▶ README.md (profile, same numbers)              │  │                                          │
 └───────────────────────────────────────────────────────────┘  └──────────────────────────────────────────┘
```

The browser never calls the GitHub API. If the data is missing, invalid or older than 7 days, the Activity section shows "Data refreshing" instead of numbers.

The Tackle Box lets visitors "drop a bait": a data question filed as a GitHub issue (`bait.yml` in the profile repo). Answered questions labelled `caught` flow through the same pipeline and appear on the site as Catches.

## Stack

Vite · React 19 · TypeScript (strict; TypeScript 7 type-checks the build, TypeScript 6 stays for typescript-eslint) · Tailwind CSS v4 · GSAP + `@gsap/react` · React Router (dev `/preview` and 404 only) · Vitest 5 + Testing Library · ESLint + Prettier · self-hosted Bricolage Grotesque, Inter and JetBrains Mono · Simple Icons plus hand-built glyphs · GitHub Pages via GitHub Actions. Python 3 with NumPy for `scripts/dickson_roots.py`.

All illustrations are hand-built inline SVG React components (no AI images). The kingfisher is rigged: eight parts with joints, six poses tweened by GSAP.

## Layout

```
src/
  content/site.ts            all visitor-facing copy (validated by site.test.ts)
  data/github.json           Gold from the pipeline (sample until the first run)
  data/dickson.json          roots of D4,1(x) = x^4 - 3x^2 + 1, computed with NumPy
  data/schema.ts             guard for github.json
  components/art/            Kingfisher, Fish, GoldenFish, DicksonFish, Rod, Lure, LakeScene, ...
  components/sections/       Hero, About, Experience, TechStack, Activity, Projects, Contact
  components/nav/            DepthNav, MobileDepthBar, PersistentUI
  pages/                     Home, NotFound, Preview (dev only)
scripts/
  dickson_roots.py           writes src/data/dickson.json
  fetch_github_data.mjs      pulls and validates gold/github.json
design/og.svg                source of public/og.png
```

## Run it

```bash
npm ci
npm run dev            # http://localhost:5173 (art gallery at /preview, hero alone at /preview?hero)
npm test -- --run      # Vitest, including content and résumé-fact checks
npm run lint
npm run build          # type-check + production build into dist/

node scripts/fetch_github_data.mjs                                        # pull Gold from GitHub
node scripts/fetch_github_data.mjs --from ../herryvo06/gold/github.json   # or from a local pipeline run
python3 scripts/dickson_roots.py                                          # regenerate dickson.json (needs NumPy)
```

Node 22.18 or newer is needed for `fetch_github_data.mjs` (it imports `schema.ts` via Node's type stripping).

## Accessibility and motion

Keyboard reachable throughout with a visible focus ring, skip link, `aria-current` on the depth nav, and a "Reveal the golden fish" button so nobody has to play the catch to read the story. `prefers-reduced-motion` turns off the intro, loops and scroll scrubbing and shows static final frames. Idle animations pause when the tab is hidden or the art is off-screen.
