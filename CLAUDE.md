# CLAUDE.md · rules for every coding session in this repo

The site is Herry's portfolio, ported from their artifact https://claude.ai/artifact/5YoozDBttESmCPn9yun8NX. It is one static `index.html` plus `photos/`, `certs/` and three PDFs. Herry's copy, tool list and section design are their decisions: fix bugs, do not rewrite content unless asked.

## Hard rules
- **No build step, no framework, no bundler, no package.json.** One `index.html`: markup, ONE `<style>` block, `<script>` blocks at the end.
- **Never invent facts, numbers, quotes, dates or links.** Facts come from Herry, `resume.pdf` or a real repo.
- Every illustration is hand-written inline SVG. Photographs are the only rasters. No AI images, stock icons or icon grids.
- Figtree is the only typeface (`--sans`, `--serif`, `--mono` all point to it).
- The nav has four entries (Home, My background, Explore, Contact). Sections 4-9 are reached through the dice.
- Each script piece is its own IIFE that returns early if its root element is missing.
- The lightbox must be `display:none` when closed (`.ocbox[hidden]{display:none}`), or it blocks every click on the page.
- My activity uses unauthenticated GitHub REST calls only. Never put a token in the page. Never show follower or star counts.
- Motion is slow and small, and every animation block has a `prefers-reduced-motion` rule.
- Copy voice: plain, specific, a little dry. Single hyphens, never em dashes.

## Checks before each commit
- `python3 -m http.server 8000` and open http://localhost:8000.
- No console errors; no horizontal overflow at 390, 1024, 1288, 1440, 1600 and 1920 px wide.
- Keyboard: visible focus, dice keys 1-6, lightbox arrows, Escape and focus trap.

## Commits
- Conventional Commits, English, imperative, ≤ 72 characters. Stage only the files of that change.
- Work on branch `insight-lake`. **Never push, merge, force-push, rebase, amend or delete branches** unless Herry asks in this session.
