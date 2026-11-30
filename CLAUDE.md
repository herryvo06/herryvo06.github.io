# CLAUDE.md · rules for every coding session in this repo

`DESIGN.md` is the single source of truth for "The Insight Lake". Read it fully before changing anything, and re-read the section you are working on before each phase.

## Hard rules
- **Never invent facts, numbers, quotes, dates or links.** Every fact comes from `DESIGN.md`, the résumé (`public/resume.pdf`), the Dickson slides (`public/dickson.pdf`) or a real repo.
- **Hide anything that depends on an unfilled `[TODO]`** (DESIGN.md section 15). Never show placeholder text to visitors.
- **All visitor-facing copy lives in `src/content/site.ts`.** Components never hard-code visitor text.
- **Canonical links only** (DESIGN.md 2.2). Experience titles, organisations and dates match the résumé character for character.
- Follow the design tokens (4.1–4.4), illustration spec (5), motion spec (6) and section specs (8) exactly. If the spec is unclear or two parts conflict, **stop and ask Herry** instead of guessing.
- **Art gate:** only art-dependent work waits for approval. The hero (Phase 3) uses only art Herry has approved (kingfisher after Phase 1; fish/rod/lure after Phase 2). Sections (Phases 4–8) and the pipeline (Phase 9) may run in parallel; they use approved components or empty, clearly marked art slots (`<ArtSlot name="..."/>`, invisible in production) that are filled after approval.
- No AI-generated images. All illustrations are hand-built inline SVG.
- Accessibility is not optional: keyboard access, visible focus, `prefers-reduced-motion`, alt text, contrast ≥ 4.5:1.

## Workflow per phase (DESIGN.md section 12)
1. Say which phase you are starting and list the steps you will take.
2. Work in small steps. After each step run the checks below.
3. Commit each step (rules below).
4. At the end of the phase: summarize what changed, list the commits (`git log --oneline`), say how Herry can preview it (`npm run dev` → URL), and list open questions.
5. **Stop and wait for Herry's approval** before the next phase.

## Commit rules (commit every step)
- Commit after **every small, meaningful change**: one config, one art part or pose set, one component, one section, one test file, one workflow, one fix, one doc update.
- Commit **only after** `npm run lint`, `npm test -- --run` and `npm run build` pass. Never commit broken code. (Pipeline repo: `pytest` and a dry run of the pipeline.)
- Stage only the files of that change (`git add <paths>`, never `git add -A` blindly). Never commit `.env`, tokens, `node_modules`, `dist`.
- **Conventional Commits**, English, imperative, ≤ 72 characters, scope = area. Examples:
  - `chore(reset): remove Sông Lam UI and art`
  - `chore(deps): add gsap and @gsap/react`
  - `feat(tokens): add night-lake palette and type scale`
  - `feat(art): add rigged kingfisher with perched pose`
  - `feat(art): add kingfisher dive and swim poses`
  - `feat(hero): add kingfisher dive intro timeline`
  - `feat(nav): add depth-line navigation with kingfisher`
  - `test(content): validate experience against resume facts`
  - `ci: add daily rebuild to Pages workflow`
  - `docs: record phase 1 decisions in DESIGN.md`
- Add a body line when the why is not obvious.
- After each phase, append a short entry to `CHANGELOG.md` (`## Phase N · <name> · <date>` + bullet list) and commit it as `docs(changelog): phase N`.
- **Never push, merge, force-push, rebase, amend or delete branches** unless Herry explicitly asks in this session. Work on branch `insight-lake`.

## Parallel work (several agents at once)
- Each track works in its **own git worktree and branch**; never two agents in the same working folder.
- **File ownership** (only the owner edits these; others request changes in their final report):
  - Track A · art + hero (`insight-lake-art`): `src/components/art/**`, `src/components/sections/Hero.tsx`, `src/pages/Preview.tsx`, `scripts/dickson_roots.py`, `src/data/dickson.json`.
  - Track C · sections (`insight-lake-sections`): `src/pages/Home.tsx`, `src/components/{nav,sections,activity,projects,ui}/**` except `Hero.tsx`, `src/lib/**`, `public/projects/**`, `public/404.html`.
  - Shared files (`src/content/site.ts`, `src/styles/tokens.css`, `package.json`, `DESIGN.md`, `CHANGELOG.md`): **append-only small edits** in the track's own commits; the lead resolves conflicts at merge time.
  - Track B · pipeline: works only in the `herryvo06/herryvo06` repo.
- Tracks never merge, rebase or push; the **lead session merges** each track branch into `insight-lake` with `git merge --no-ff` after lint, tests and build pass, and reports to Herry.

## Commands
- `npm run dev` · local preview at http://localhost:5173 (`/preview` for the art gallery)
- `npm test -- --run` · Vitest (includes `site.ts` content validation)
- `npm run lint` · ESLint
- `npm run build` · type-check + production build into `dist/`
- `python3 scripts/dickson_roots.py` · regenerate `src/data/dickson.json`
