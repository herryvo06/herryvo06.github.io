# DESIGN.md · Herry Vo · "The Insight Lake"

> **What this is:** the complete, final spec for rebuilding `herryvo06/herryvo06.github.io` (the website) and building `herryvo06/herryvo06` (the profile repo that holds the data pipeline).
> **Who reads it:** Claude Code (CLI) or any coding agent, plus Herry.
> **How to use it:** put this file and `CLAUDE.md` at the root of the repo. Build **one phase at a time** (section 12). Each phase ends with passing checks and small commits.
> **Golden rule:** never invent facts, numbers, quotes, dates or links. Everything visitors read comes from this file, the résumé, or real repo data. Anything marked `[TODO]` is **hidden** on the site until Herry fills it in.

Version 1.0 · 2026-11-30 · Decisions D1–D16 come from Herry's design interview (log in section 14).

---

## Table of contents
0. The idea
1. Goals, audience, success criteria
2. Canonical facts, links and assets
3. Voice and copy rules
4. Visual design system
5. Illustration and character spec
6. Motion spec
7. Information architecture and layout
8. Section specs with acceptance criteria
9. Content model (`site.ts`) and data contracts
10. Site architecture (repo layout, stack, CI)
11. Data pipeline (`herryvo06/herryvo06`)
12. Build phases
13. Quality bar and launch checklist
14. Decision log
15. Open TODOs for Herry

---

## 0. The idea

**Theme: "The Insight Lake": fishing for insight in a data lake.**

Herry is the angler. Data tools are the rod. Insights are the fish. The lake is a **data lake**, and its depth is the **medallion architecture** every data engineer knows:

| Layer | Water | Meaning |
|---|---|---|
| 🥉 Bronze | shallow | raw data |
| 🥈 Silver | mid-lake | cleaned data |
| 🥇 Gold | the deep bottom | insight, the most valuable fish |

A line that reaches a golden fish must pass through all three layers: that is a **pipeline**. A recruiter who sees the picture understands that Herry knows data architecture.

**Four things that make it only-Herry's:**
1. **Personal truth:** Herry genuinely loves fishing. The mascot is the **kingfisher**, the most precise fisher in nature, a metaphor for a query that hits its target.
2. **Living data:** the GitHub Activity section is built from Herry's real GitHub data.
3. **Visitors take part:** the **Tackle Box** lets a visitor "drop a bait" (a data question, as a GitHub issue); Herry answers with a small analysis.
4. **Real engineering:** the site's data comes from a real medallion pipeline (GitHub API → Bronze → Silver → Gold). **The site's infrastructure is built the way the site illustrates it.**

**Math signature:** the rarest golden fish swims along the roots of a Dickson self-reciprocal polynomial from Herry's own research. Its roots are ±φ and ±1/φ (the golden ratio), so **the golden fish swims through the golden ratio**. Whoever catches it opens Herry's research story.

**Do not borrow from the reference sites:** no rice terraces, cats, koi, farmers, seedling buttons, in-browser SQL editors or timezone skies. Learn from their thinking, not their features.

---

## 1. Goals, audience, success criteria

- **Primary audience:** US recruiters and hiring managers for **Data Engineering internships (Summer 2027)**, later Analytics Engineering. They open the link from a résumé or LinkedIn and spend 30–60 seconds.
- **In 10 seconds they must know:** name, "Data Engineering", Math + CS at Knox, 4.0 GPA, open to Summer 2027 internships, where the résumé is.
- **In 60 seconds they should remember:** "the kingfisher data engineer whose site runs on a real medallion pipeline, who traced $16B of remittances and does math research."
- **Top priority from Herry:** the UI must be **genuinely beautiful and impressive**, and the first screen must hook hard (D1, D16).

**Target devices:** desktop first (≥ 1024 px, designed at 1280 and 1440, checked at 1920). Below 1024 px a real single-column layout: no horizontal scroll, depth nav becomes a slim bottom progress line, intro animation simplified, the lure follows touch only while dragging.

**Non-goals:** blog/CMS, backend server, cookies or tracking pixels, light theme, multiple languages, testimonials (none collected yet).

**Success criteria for launch:**
- [ ] Every fact matches the résumé and LinkedIn character for character.
- [ ] Lighthouse (desktop) ≥ 90 for Performance, Accessibility, Best Practices, SEO; mobile Performance ≥ 75.
- [ ] Fully usable by keyboard; `prefers-reduced-motion` honoured everywhere.
- [ ] Zero broken links; zero placeholder or TODO text visible.
- [ ] GitHub Activity numbers refresh automatically every day.

---

## 2. Canonical facts, links and assets

### 2.1 Identity
| Field | Value |
|---|---|
| Display name | **Herry Vo** (D6). Full name "Uy (Herry) Vo" only in `<meta>` description and résumé. |
| School | Knox College, Galesburg, IL · B.S. Mathematics and Computer Science · Expected June 2029 · GPA 4.0/4.0 |
| Target | Summer 2027 Data Engineering internships → Analytics Engineering |

### 2.2 Links (use these exact URLs everywhere)
| | URL |
|---|---|
| Website | https://herryvo06.github.io |
| GitHub | https://github.com/herryvo06 |
| LinkedIn | https://www.linkedin.com/in/herryvo/ |
| Email | mailto:syquocuyvo@gmail.com |
| Résumé | https://herryvo06.github.io/resume.pdf (served from `public/resume.pdf`) |
| Dickson slides | https://herryvo06.github.io/dickson.pdf (served from `public/dickson.pdf`) |
| SEA project repo | https://github.com/herryvo06/Southeast-Asia-Financial-Flows-Analytics |
| Tackle Box issues | https://github.com/herryvo06/herryvo06/issues (new issue via template `bait.yml`) |
| Site source | https://github.com/herryvo06/herryvo06.github.io |

### 2.3 Assets Herry provides
| Asset | Source | Ship as |
|---|---|---|
| Portrait | `portrait.png` (1254×1254, already circular-friendly) | `public/img/portrait-400.webp` + `portrait-800.webp` (srcset), ≤ 60 KB each |
| Dickson slides | `dickson-slides.pdf` (35 pages, "Dickson Self-reciprocal Polynomials", WIMIN 2026) | `public/dickson.pdf` |
| SEA figures | `reports/figures/01…06*.png` in the SEA repo | `public/projects/sea/*.webp`, ≤ 120 KB each |
| Résumé | existing `public/resume.pdf` (Herry will replace with the corrected version) | `public/resume.pdf` |

### 2.4 Not used on the site (D6)
Hometown (Nghệ An), the Sa Pa tree campaign, the old "Sông Lam" theme, testimonials.

---

## 3. Voice and copy rules

- **English only.** American spelling.
- Short, concrete, first person ("I build…"). One idea per sentence.
- Every claim with a number must come from the résumé or a repo.
- Fishing words season the copy; they never hide meaning. A recruiter must understand every label without knowing the metaphor (e.g. section heading `Experience`, with the depth tag `5m · Bronze` as decoration).
- No em-dash chains, no buzzword lists ("passionate", "guru", "ninja").
- Numbers: `$16.0B`, `10.1×`, `275 records`, `30+ tickets/week`.

---

## 4. Visual design system

### 4.1 Palette ("Night lake · kingfisher")
All colours as CSS custom properties in `src/styles/tokens.css`, exposed to Tailwind v4 via `@theme`.

| Token | Hex | Use |
|---|---|---|
| `--sky-top` | `#070D1C` | top of the night sky |
| `--sky-bottom` | `#0F2238` | sky at the horizon |
| `--surface` | `#16455A` | water surface band, ripples |
| `--water-bronze` | `#0E5566` | Bronze layer (teal) |
| `--water-silver` | `#0A2D4A` | Silver layer (navy) |
| `--water-gold` | `#040A16` | Gold layer (near-black) |
| `--kf-blue` | `#18B4F0` | **accent 1**: kingfisher back. Links, focus rings, active nav |
| `--kf-blue-deep` | `#0A6FB8` | kingfisher wing shadow, pressed states |
| `--kf-orange` | `#FF7A1F` | **accent 2**: kingfisher breast. Primary CTA, highlights, hottest calendar cells |
| `--gold-glow` | `#FFC94A` | golden fish, Gold labels, Dickson constellation |
| `--metal-bronze` | `#C9844A` | "Bronze" layer label |
| `--metal-silver` | `#C7D1DB` | "Silver" layer label |
| `--metal-gold` | `#F2C14E` | "Gold" layer label |
| `--ink` | `#EAF3F8` | main text |
| `--ink-muted` | `#93AABD` | secondary text |
| `--ink-faint` | `#5D7489` | captions, axis labels |
| `--card` | `rgba(16, 38, 60, 0.62)` | glass cards (with `backdrop-filter: blur(12px)`) |
| `--card-border` | `rgba(147, 170, 189, 0.16)` | 1 px card border |

Rules:
- Only two accent hues: `--kf-blue` and `--kf-orange`. Gold is reserved for the golden fish, Gold layer and Dickson.
- Text contrast ≥ 4.5:1 on its actual background (check against the darkest and lightest water behind it).
- Page background is a single tall gradient: sky → surface → bronze → silver → gold, positioned so each section sits in its layer.

### 4.2 Typography
Self-hosted with `@fontsource` (no Google Fonts requests).

| Role | Font | Sizes (desktop) |
|---|---|---|
| Display (name, section titles) | **Bricolage Grotesque** 700/800 | name 88–112 px (`clamp`), H2 48 px |
| Body | **Inter** 400/500/600 | 17–18 px, line-height 1.6 |
| Mono (depth tags, numbers, code, labels) | **JetBrains Mono** 400/600 | 13–15 px, uppercase tracking 0.08em for tags |

Numbers in stats use `font-variant-numeric: tabular-nums`.

### 4.3 Spacing, layout, breakpoints
- 8 px spacing scale. Content max width 1200 px, side padding 48 px (desktop) / 20 px (mobile).
- Each section ≥ 100 vh tall on desktop so the dive feels physical; content vertically centred.
- Right gutter of 88 px reserved for the depth nav (desktop).
- Breakpoints: `sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`.
- Cards: radius 20 px, 1 px border, glass background, inner padding 28–32 px.

### 4.4 Motifs
- **Fishing line:** 1.5 px line, colour by layer, slight catenary sag.
- **Ripples:** concentric ellipses on the water surface and around the portrait.
- **Light shafts:** soft diagonal gradients from the surface, fading by Silver.
- **Particles:** a few slow-rising bubbles; plankton specks that glow faintly in Gold. Max 40 particles.
- **Depth tags:** mono labels like `05m · BRONZE` next to each section heading.
- **Layer boundaries:** a faint horizontal line with the metal label (`BRONZE`, `SILVER`, `GOLD`) at the left edge.

---

## 5. Illustration and character spec

### 5.1 Style
Flat vector with depth: 2–4 tones per shape, soft gradients for volume, one rim light from above, no outlines (or 1 px darker outline only where needed for separation). Elegant, not cartoony. All art is **hand-built inline SVG**, React components, `viewBox`-based, no raster images except the portrait and project figures. **No AI-generated images** (D5).

### 5.2 Kingfisher (hero character, built first)
- Species reference: common kingfisher (*Alcedo atthis*): cobalt-to-cyan back and crown (`--kf-blue`, `--kf-blue-deep`), orange breast and cheek (`--kf-orange`), white throat patch, long dagger beak (dark), small red-orange feet, short tail.
- **Rigged parts** (separate `<g>` with transform origins set at joints): `body`, `head`, `beak`, `eye` (with highlight), `wingL`, `wingR`, `tail`, `feet`.
- **Poses** (each a set of part transforms, tweenable): `perched`, `alert` (head forward), `dive` (wings swept back, body straight, beak down), `swim` (underwater streamline), `holding` (beak holding a small golden fish), `nav` (small simplified pose for the depth nav icon).
- Sizes: hero 220–280 px wide; nav icon 36 px. The nav icon uses the same parts, simplified.
- Idle life: blink every 3–6 s, small head tilts, feather shimmer on the back (gradient shift).

### 5.3 Fish
- **Ordinary fish:** 3 species shapes (slim, round, long), body + dorsal fin + tail parts. Colours from the water palette, lightened, so they read as "data" rather than decoration. Tail wag and body sway while swimming.
- **Golden fish (Gold layer):** same anatomy, `--gold-glow` body with radial glow (cheap: a blurred duplicate behind, not a heavy SVG filter on every frame).
- **Dickson golden fish:** largest and most detailed, faint φ pattern on the scales, stronger glow, a trail of tiny light particles.

### 5.4 Rod, line, lure
- Bamboo-style rod reaching in from the left edge of the hero, slight bend.
- Line from rod tip to the lure; it follows the lure with a smooth catenary (spring physics).
- Lure: small orange-and-blue fly (kingfisher colours).

### 5.5 Lake scene
- Horizon with distant reeds/treeline silhouettes, a few stars, a soft moon glow (static; no time-of-day logic).
- Water surface with animated ripples.
- Layer bands as in 4.1; lake bed at the bottom of Gold with stones and the Dickson constellation.

### 5.6 Art approval gate (D5)
Phase 1 produces a **preview page** (`/preview`, dev-only route) showing each character in every pose on light and dark backgrounds. Herry approves before any section is built. If after 2–3 feedback rounds the kingfisher still is not a "wow", Herry will draw or commission it and code will only handle motion.

---

## 6. Motion spec

Library: **GSAP** + **ScrollTrigger** (free, including plugins), via `@gsap/react` `useGSAP`. One GSAP context per component, cleaned up on unmount.

### 6.1 Global rules
- Animate only `transform` and `opacity` (and SVG attributes where unavoidable). 60 fps target on a mid laptop.
- Easing: `power2.out` for UI, `power3.in` for the dive, `sine.inOut` for idle loops.
- **`prefers-reduced-motion: reduce`:** no intro, no parallax, no swimming loops; static final frames; fish shown in place; scroll jumps instead of smooth scroll.
- Pause all loops when the tab is hidden and when the hero is off-screen.

### 6.2 Hero intro: "the kingfisher's dive" (D3), total ≤ 4.0 s, plays once per session (`sessionStorage`)
| Time | Event |
|---|---|
| 0.0–0.6 s | Night lake fades in; stars twinkle; kingfisher `perched` on the rod. |
| 0.4–1.6 s | Name types/fades in in the sky; role line follows. CTAs fade in at 1.2 s. |
| 1.8–2.2 s | Kingfisher `alert` → `dive`; plunges along an arc into the water. |
| 2.2–2.5 s | Splash + ripple rings on the surface. |
| 2.4–3.6 s | Line drops through the layers; labels flash `BRONZE` → `SILVER` → `GOLD` as it crosses each boundary. |
| 3.6–4.0 s | Line stops in front of a glowing golden fish; tagline appears. Interaction unlocks. |
- **Skip** button (bottom-left, keyboard focusable, also `Esc`) jumps to the final frame.
- The CTAs are clickable from 1.2 s; the intro never blocks scrolling (scrolling skips it).

### 6.3 Hero interaction
- The lure follows the cursor within the water area (spring, slight lag); the line follows the lure.
- Ordinary fish within ~160 px turn towards the lure and nibble; then swim off.
- The Dickson golden fish avoids the lure (section 8.8).

### 6.4 Scroll = dive
- Background gradient position is scrubbed by scroll, so the water darkens as you descend.
- Light shafts fade out by Silver; plankton glow fades in at Gold.
- Section content reveals: fade + 24 px rise, once, staggered 60 ms.
- Contact ("Reel it in"): as it enters, the line in the nav retracts upward and the kingfisher returns to the surface pose.

### 6.5 Depth nav motion (D4)
Kingfisher icon position = scroll progress (scrubbed). Pose switches by layer: surface `perched`, Bronze/Silver `swim`, Gold `holding`, Contact `perched` at top. Clicking an anchor: quick dive tween of the icon + smooth scroll (0.8 s).

---

## 7. Information architecture and layout

Single page, sections in depth order (D3). Router only for `/preview` (dev) and the 404 page; case studies open as accessible dialogs with deep links via hash (`#project-sea`, `#project-dickson`).

| Depth tag | Section id | Heading | Layer |
|---|---|---|---|
| `00m` | `#surface` | (Hero) | sky + surface |
| `02m` | `#about` | About | just below surface |
| `05m` | `#experience` | Experience | Bronze |
| `08m` | `#stack` | Tech Stack & Ecosystem | Bronze → Silver |
| `12m` | `#activity` | GitHub Activity 2026 | Silver |
| `18m` | `#projects` | Projects | Gold |
| `↑` | `#contact` | Reel it in | back to surface (visual: line rising) |

### 7.1 Depth-line navigation (D4)
- Fixed, right edge, vertically centred, 70 vh tall. A thin vertical fishing line with 7 anchor points labelled by depth: `0m Surface`, `2m About`, `5m Experience`, `8m Tech stack`, `12m GitHub 2026`, `18m Projects`, `↑ Reel it in`.
- Line colour changes along its length: bronze → silver → gold segments.
- The kingfisher icon clings to the line and slides with scroll progress.
- Hover/focus on an anchor shows the section name in a small label to the left. Active anchor glows `--kf-blue`.
- Semantics: `<nav aria-label="Sections">` with a list of links; `aria-current="true"` on the active one. Keyboard: Tab through anchors, Enter to jump.
- Mobile (< 1024 px): slim horizontal progress line at the bottom with the kingfisher icon riding it; tap opens a sheet with the 7 links.

### 7.2 Persistent UI
- Top-left: small wordmark `Herry Vo` (appears after leaving the hero).
- Top-right: `Résumé ↓` button (appears after leaving the hero).
- Skip-to-content link as the first focusable element.

---

## 8. Section specs with acceptance criteria

### 8.1 Hero · `00m` (D3, D6)
**Layout (desktop):** full viewport. Sky in the top 45 %, water below. Rod from the left edge; kingfisher on the rod. Text block centred-left in the sky:
- `Herry Vo` (display, huge)
- Rotating fact line (mono, typed with cursor), cycles every 3.5 s
- Two CTAs: **Download Résumé** (orange, primary, `/resume.pdf`, `download`) · **Cast me a message** (outline blue, scrolls to `#contact`)
- Small icon row: GitHub, LinkedIn, Email
- Tagline appears in the water near the golden fish at the end of the intro.

**Copy (drafts; Herry will rewrite later, keep them in `site.ts`):**
- Tagline: *I dive through raw data to land the insight.*
- Rotating facts:
  1. `Data Engineering intern-to-be · Summer 2027`
  2. `Math + CS @ Knox College · 4.0 GPA`
  3. `Traced $16B of remittances into Vietnam with a Python ETL pipeline`
  4. `Presented Dickson polynomial research at 2 math conferences (Rose-Hulman & WIMIN 2026)`

**Acceptance:**
- [ ] Name, role fact, both CTAs visible without scrolling at 1280×720.
- [ ] Intro ≤ 4 s, skippable (button + Esc + scroll), once per session, off under reduced motion.
- [ ] Lure follows cursor; ordinary fish react; Dickson fish avoids (8.8).
- [ ] Rotating facts pause on hover/focus and are announced politely (`aria-live="polite"` on change, not on every keystroke).

### 8.2 About · `02m` (D7)
Two columns (5/7 split).
- **Left, "The Angler":** portrait in a round frame with animated ripple rings; under it 3 sentences `[TODO: Herry writes]`. Until then, use this draft (flag `bioIsDraft: true` in `site.ts`; it may ship only if Herry approves it):
  > I'm Herry, a Math + CS student at Knox College who likes finding the structure hidden in messy data. I build pipelines that turn raw sources into numbers people can trust. I'm looking for a Summer 2027 Data Engineering internship, on my way to Analytics Engineering.
- Keywords as **bobbing fishing floats** (float shape with the label beside it, gentle bob, staggered): `ETL Pipelines`, `SQL`, `Data Modeling`, `Python`, `Math Research`.
- **Right, "Catch Log" (Honors & Awards):** a log list, each row: small fish icon · title · detail · year (mono).

| Title | Detail | Year |
|---|---|---|
| Dean's List | 3 terms, Knox College | `[TODO]` |
| Knox Trustees Scholar | Knox College | `[TODO]` |
| Land of Lincoln Award | Knox College | `[TODO]` |
| Presenter | Rose-Hulman Undergraduate Mathematics Conference | 2026 |
| Presenter | Undergraduate Mathematics Conference, WIMIN | Sep 2026 |
| Certification | Google Data Analytics | `[TODO]` |
| Certification | HackerRank SQL (Advanced) | `[TODO]` |
| Certification | CodePath TIP 103 · AI 201 | `[TODO]` |

Rows with a `[TODO]` year render without the year until filled (never a placeholder).

**Acceptance:**
- [ ] Portrait served as WebP with `srcset`, `alt="Portrait of Herry Vo"`, ≤ 60 KB at 400 px.
- [ ] All Catch Log entries match the résumé.

### 8.3 Experience · `05m · Bronze` (D8)
**Layout:** a vertical fishing line down the centre-left; each role is a hook with a card to its right. Two groups with small headings **Now** and **Before**.
Each card: title (bold) · organisation · dates (mono) · location · one highlight line with a number · stack chips. Click/Enter expands the full résumé bullets (disclosure with animated height).

Copy **character for character** from the résumé:

**Now**
1. **Data Support Assistant** · ITS Team, Knox College · Galesburg, IL · Sep 2026 – Present
   - Highlight: *Excel VBA macros classify 100+ Jira records monthly, saving 3 hours per reporting cycle.*
   - Stack: Excel, VBA, Jira, Reftab
   - Bullets:
     - Resolve 30+ Jira Service Desk tickets weekly by diagnosing Wi-Fi connectivity, account access, and device configuration issues, documenting troubleshooting steps and resolution outcomes
     - Develop Excel VBA macros to standardize incident categories, classify 100+ Jira records monthly, and refresh PivotTable summaries of ticket volume and resolution status, saving 3 hours per reporting cycle
     - Reconcile Reftab asset IDs, serial numbers, and device assignments against equipment checkout logs, identifying status mismatches and correcting outdated inventory records across 200+ devices
2. **EdTech Analytics Assistant** · Brightspace LMS Team, Knox College · Galesburg, IL · Aug 2026 – Present
   - Highlight: *Analyzed 600+ survey responses with pandas and Seaborn; found 5 usability issues across 4 testing sessions.*
   - Stack: Python, pandas, Seaborn
   - Bullets:
     - Analyze 600+ Brightspace survey responses using pandas and Seaborn to identify recurring navigation and assignment-tracking issues
     - Identify 5 usability issues across 4 student testing sessions involving course discovery, module navigation, assignment submission, deadline tracking, and grade access; develop 20+ targeted guides and FAQs

**Before**

3. **SQL & Database Architecture Extern** · Extern | Breaking Games · Remote · Aug 2026 – Oct 2026
   - Highlight: *Designed a relational MySQL schema for 6 e-commerce datasets.*
   - Stack: MySQL, SQL, HTML
   - Bullets:
     - Designed a relational MySQL schema for 6 e-commerce datasets and wrote SQL queries for sales and marketing analysis
     - Analyzed conversion, cart abandonment, and campaign performance metrics to identify customer-behavior trends
     - Cross-checked SQL and AI-assisted analyses against source records; developed an HTML dashboard for business stakeholders
4. **Undergraduate Researcher – Dickson Self-reciprocal Polynomials** · Knox College · Advisor: Prof. Neranga Fernando · Galesburg, IL · Nov 2025 – Mar 2026
   - Highlight: *Python + SymPy pipeline to test conjectures; presented at Rose-Hulman 2026.*
   - Stack: Python, NumPy, SymPy, Matplotlib, LaTeX
   - Bullets:
     - Built a Python pipeline with NumPy and SymPy to generate Dickson polynomials, automate factorization and root analysis, and computationally test mathematical conjectures
     - Visualized polynomial root distributions and symmetry patterns using Matplotlib, translating computational findings into LaTeX proofs and presenting results at the 2026 Rose-Hulman Undergraduate Mathematics Conference
5. **Data Analytics Intern** · MathExpress Center · Hanoi, Vietnam · May 2025 – Aug 2025
   - Highlight: *Power BI dashboards that helped 50+ more students earn A grades.*
   - Stack: Excel, Power BI
   - Bullets:
     - Tracked attendance and assessment scores for 300+ students in Excel using PivotTables and VLOOKUP
     - Developed Power BI dashboards to identify learning gaps and guide targeted tutoring interventions, contributing to 50+ additional students earning A grades
     - Prepared monthly progress reports for 50+ parents, translating academic data into actionable learning recommendations

**Acceptance:**
- [ ] Titles, organisations, dates identical to the résumé (a unit test compares `site.ts` against `src/content/resume-facts.json`).
- [ ] Disclosures are keyboard operable with `aria-expanded`.

### 8.4 Tech Stack & Ecosystem · `08m` (D9, D10)
**Layout:** a table-like grid of exactly **8 groups** (left: emoji + group name; right: badges), styled as glass rows. Badges have an icon (Simple Icons SVG, monochrome, tinted) + name. Tools Simple Icons does not cover (SQL, Delta Lake, Apache Iceberg, dbt Core, Fivetran, Dagster, Power BI, Excel, Tableau, Looker Studio, AWS (S3)) get **custom hand-built glyphs** in the same style (24×24 `viewBox`, single-colour path, tinted like the rest): original marks that evoke the tool, not copies of its trademark (D17). In `site.ts` their `icon` is `"custom:<slug>"`.
**Two tiers:** `heavy` = heavily used (larger badge, full colour, subtle glow) · `regular` = regularly used (smaller badge, muted). Legend above the grid: `● Heavily used  ○ Regularly used`.
Hover/focus shows a tooltip "Used in: …" when `usedIn` is set.

| Group | Tools (order as shown) |
|---|---|
| 🏢 Data Warehouse | SQL, MySQL, PostgreSQL, Snowflake, BigQuery |
| 🌊 Data Lakehouse | Databricks, DuckDB, Delta Lake, Apache Iceberg |
| 🔄 Data Processing & Transformation | Python, pandas, NumPy, dbt Core, Apache Spark, Kafka |
| 📥 Data Integration & Reverse ETL | Airbyte, Fivetran |
| ⚙️ Orchestration | Apache Airflow, Dagster |
| 📊 BI & Analytics | Power BI, Excel, Tableau, Looker Studio, Streamlit |
| 🚀 DevOps & Cloud | Git, GitHub, GitHub Actions, Docker, AWS (S3), GCP |
| 🤖 AI Tooling | Claude Code, Cursor |

Initial tiers (from the résumé; Herry will adjust in `site.ts`): `heavy` = SQL, MySQL, Python, pandas, NumPy, Power BI, Excel, Git, GitHub; everything else `regular`. Known `usedIn`: pandas → SEA Financial Flows, Brightspace analysis · MySQL → Breaking Games extern · Power BI → MathExpress · DuckDB, GitHub Actions → The Insight Lake pipeline.
Each tool also has `enabled: boolean` so Herry can hide a tool until there is hands-on work behind it. `[TODO: Herry confirms tiers]`

**Acceptance:**
- [ ] Exactly 8 groups, names as above.
- [ ] Tier is conveyed by size and text (visually hidden "heavily used"), not colour alone.

### 8.5 GitHub Activity 2026 · `12m · Silver` (D11)
Data from `src/data/github.json` (section 9.3). Layout: two columns (≈ 60/40).

**Left card:**
- Headline: `{total} contributions · 2026` and the range `Jan 1, 2026 – {lastDay}` (right-aligned, muted).
- **Isometric 3D contribution calendar** (SVG, no 3D library): 7 rows (weekdays) × N weeks from Jan 1, 2026 to the last day in the data. Each day is an isometric block; block height ∝ contributions (log-ish scale, cap at the 95th percentile); colour ramp: empty (silver water, slightly lighter) → `--surface` → `--kf-blue` → `--kf-orange` for the top bucket. Month labels along the front edge. Hover/focus on a block: tooltip `Mar 14, 2026 · 6 contributions`. Blocks rise in with a stagger the first time the section enters view.
- Three stat cards: **Current streak** (`N days`, range), **Longest streak** (`N days`, range), **Active days** (`N / total days`).
- Legend `Less ▢▢▢▢ More` and a disclosure "Weekly rhythm and monthly numbers" revealing a small weekday bar chart + monthly table.

**Right column:**
- **GitHub stats** card: Contributions · Commits authored · Pull requests · Issues opened · Repos contributed to · Stars earned (icon, label, tabular number; contributions in `--kf-orange`).
- **Top languages** card: a single stacked bar + legend with percentages, toggle **By size / By repo**.
- Header row: `Refreshed {relative time}` (from `generatedAt`) and `View on GitHub ↗`.
- Footnote: *From the GitHub API via a Python + DuckDB medallion pipeline in my profile repository. Private repositories count as numbers only.*

Accessibility: the calendar has a visually hidden table alternative (month × contributions).
Do not copy another site's look: use our palette, fonts and glass cards.

**Acceptance:**
- [ ] Renders from `github.json` only; no API calls from the browser.
- [ ] Unit tests: streak display, date range, empty/stale state (shows "Data refreshing" rather than zeros if the file is missing or older than 7 days).

### 8.6 Projects · `18m · Gold` (D13)
**Layout:** fish cards in a row (2 real + 1 ghost). Each card is shaped like a stylised fish tag (rounded card with a fish silhouette and a gold rim when Depth = Gold).

**Card fields:** **Species** (type) · **Spot** (data source) · **Bait** (stack) · **Weight** (headline number) · **Depth** (🥉 Bronze: code runs · 🥈 Silver: README + tests · 🥇 Gold: measurable result + case study). Buttons: **Read the case study** (opens dialog) · **Repo ↗** / **Slides ↗**.

**Case study dialog** (full-screen sheet, focus-trapped, Esc closes, URL hash updates): **The question → The data → The approach (diagram) → The result → What I'd change**, with figures.

#### Project 1 · Southeast Asia Financial Flows Analytics
- Species: ETL + analysis · Spot: World Bank / KNOMAD (3 datasets) · Bait: Python, pandas, NumPy, Matplotlib, Seaborn · Weight: **$1.6B → $16.0B** · Depth: 🥇
- **The question:** Millions of Vietnamese work abroad and send money home. How big has that flow become, and how does it compare with foreign investment and with Vietnam's neighbors?
- **The data:** KNOMAD inward remittance flows (2000–2024, ~210 economies, xlsx); World Bank WDI FDI net inflows and GDP (csv). Integrated into **275 country-year records across 11 Southeast Asian economies (2000–2024)**.
- **The approach:** diagram `raw xlsx/csv → standardize country identifiers → handle missing values (KNOMAD zeros treated as missing) → ASEAN panel → analysis tables → figures`. Built as `run_pipeline.py` + `src/` modules.
- **The result:** remittances grew **10.1×** ($1.6B in 2000 → $16.0B in 2024, **10.1% CAGR**); in 2024 they were **79% of FDI** ($20.2B); Vietnam is **#3 in ASEAN** with an **18%** share; relative to GDP, remittances fell from a ~8% peak (2007) to ~3.3% since 2015. Figures: `01_vietnam_remittance_trend`, `02_remittances_vs_fdi`, `04_asean_2024_ranking`.
- **What I'd change:** from the repo's data-quality notes: KNOMAD stores "not reported" as 0; Cambodia (~2019) and Indonesia (~2005) show series revisions; FDI is net and volatile, so the comparison is order of magnitude. Next step `[TODO: Herry confirms or rewrites]`.
- Link: repo URL (2.2).

#### Project 2 · Dickson Self-reciprocal Polynomials (the rare golden fish)
- Species: Math research · Spot: Dickson polynomials generated with SymPy · Bait: Python, NumPy, SymPy, Matplotlib, LaTeX · Weight: **complete classification over ℤ, ℤ₂, ℤₚ (p ≥ 5)** · Depth: 🥇
- **The question:** when is the Dickson polynomial of the (k+1)-th kind, Dₙ,ₖ(x), self-reciprocal (palindromic coefficients) over ℤ and over ℤₚ?
- **The data:** families of Dₙ,ₖ(x) = Σ_{i=0}^{⌊n/2⌋} ((n − ki)/(n − i)) · C(n − i, i) · (−1)^i · x^{n−2i}, generated and factored programmatically.
- **The approach:** a Python + NumPy + SymPy pipeline that generates polynomials, automates factorization and root analysis, and tests conjectures; Matplotlib root plots; results turned into LaTeX proofs.
- **The result (from the slides):**
  - Over ℤ: if Dₙ,ₖ is self-reciprocal then n is even; for even n > 1 it is self-reciprocal **iff (k, n) ∈ {(1, 4), (3, 2)}**: D₄,₁ = x⁴ − 3x² + 1 and D₂,₃ = x² + 1.
  - Over ℤ₂: k = 0 never; k = 1 iff n = 2 or 4.
  - Over ℤₚ, p > 5: iff (k, n) ∈ {(1, 4), (3, 2)}. p = 5: a full family classification.
  - Over ℤ₃: an open conjecture.
  - Presented at the **Rose-Hulman Undergraduate Mathematics Conference 2026** and **WIMIN 2026** (Sep 26, 2026). Advisor: Prof. Neranga Fernando.
- **What I'd change / next:** settle characteristic 3; explore applications in coding theory (from the slides' Future Research).
- Link: **Slides ↗** `/dickson.pdf`.

#### Ghost card
Faded fish silhouette, dashed border, text: **More catches coming soon** · *New projects are on the line.* Not clickable.

**Acceptance:**
- [ ] All numbers match the SEA README and the slides exactly.
- [ ] Dialog: focus trap, Esc, returns focus to the triggering card, deep link by hash.

### 8.7 Contact · "Reel it in" (D14)
**Layout:** the scene rises back toward the surface; the kingfisher returns to `perched`.
- **Cast me a message:** heading + one line (*Open to Summer 2027 Data Engineering internships.* + reply-time promise `[TODO: Herry confirms]`). Four floats (large buttons shaped like fishing floats): **Email**, **LinkedIn**, **GitHub**, **Résumé**.
- **Tackle Box:** heading *Tackle Box · drop a bait*, text: *Ask me a data question. I'll answer with a small analysis.* Button **Drop a bait 🪱** → `https://github.com/herryvo06/herryvo06/issues/new?template=bait.yml`. Below: **Catches**, answered questions from `github.json → tackleBox.catches` (title, date answered, link). If none: *The first catch is waiting for your bait.*
- **Footer:** Email · LinkedIn · GitHub · Résumé · **Source on GitHub** · `© 2026 Herry Vo` · small kingfisher mark.
- No booking link.

**Acceptance:**
- [ ] Every link works; email uses `mailto:`.
- [ ] Catches render from data, newest first, max 6, with "See all" link to the issues list.

### 8.8 The Dickson golden fish (D15)
- **Path:** roots of **D₄,₁(x) = x⁴ − 3x² + 1**, which are **x = ±φ, ±1/φ** (φ = (1+√5)/2 ≈ 1.618, 1/φ ≈ 0.618). They form reciprocal pairs (r, 1/r): (φ, 1/φ) and (−φ, −1/φ). Compute them at build time (`scripts/dickson_roots.py` with NumPy → `src/data/dickson.json`) so the numbers are real, not typed by hand.
- **Render:** in the Gold band of the hero (and on the lake bed), the four roots are mapped on a horizontal axis as faint glowing star points; reciprocal pairs are joined by arcs (one pair above the axis, the other below), forming a constellation. The fish swims a smooth closed path through the four roots along those arcs. On hover near the constellation: `D₄,₁(x) = x⁴ − 3x² + 1 · roots ±φ, ±1/φ`.
- **Rarity:** appears ~8 s every ~20 s; enters from the dark, swims the path, then fades.
- **Catch:** it steers away when the lure is within 120 px but cannot leave its path, so the visitor catches it by placing the lure ahead of it. Catch = lure within 28 px of the fish's head.
- **Reward:** the line snaps taut, the nav kingfisher switches to `holding`, and a dialog opens: *You caught the rarest fish in the lake.* → three steps: **The question** · **The pipeline** (Python + SymPy testing conjectures) · **The result** (the theorems, highlighting that D₄,₁'s roots are the golden ratio) + **View slides**. The same story is reachable from Project 2.
- **Accessibility:** a **Reveal the golden fish** button (visible on focus, always visible under reduced motion) opens the same dialog.

**Acceptance:**
- [ ] `dickson.json` holds the 4 roots computed by NumPy; a test checks each root satisfies the polynomial (|f(r)| < 1e-9) and each pair multiplies to 1.
- [ ] Catchable with a mouse in under ~30 s by an average user; reveal button works by keyboard.

### 8.9 404 page
Dark lake, kingfisher looking puzzled at an empty line: *Nothing biting here.* Button: **Back to the surface**.

---

## 9. Content model and data contracts

### 9.1 `src/content/site.ts` (single source of visitor-facing copy)
```ts
export type Tier = "heavy" | "regular";
export type Depth = "bronze" | "silver" | "gold";

export interface Site {
  meta: { title: string; description: string; url: string; ogImage: string };
  person: { displayName: string; fullName: string; school: string; target: string };
  links: { github: string; linkedin: string; email: string; resume: string; source: string; tackleBoxNew: string; tackleBoxAll: string };
  hero: { tagline: string; rotatingFacts: string[]; ctas: { resume: string; contact: string } };
  about: { bio: string[]; bioIsDraft: boolean; keywords: string[]; catchLog: { title: string; detail: string; year?: string }[] };
  experience: { group: "now" | "before"; title: string; org: string; location: string; dates: string; highlight: string; stack: string[]; bullets: string[]; advisor?: string }[];
  stack: { group: string; emoji: string; tools: { name: string; icon: string; tier: Tier; enabled: boolean; usedIn?: string[] }[] }[];
  projects: {
    id: string; name: string; species: string; spot: string; bait: string[]; weight: string; depth: Depth;
    links: { label: string; href: string }[];
    caseStudy: { question: string; data: string; approach: string; diagram: string[]; result: string[]; change: string; figures: { src: string; alt: string }[] };
  }[];
  ghostCard: { title: string; subtitle: string };
  contact: { heading: string; line: string; tackleBox: { heading: string; text: string; button: string; empty: string } };
  dickson: { revealLabel: string; caughtTitle: string; steps: { title: string; body: string }[] };
  nav: { id: string; depth: string; label: string }[];
}
```

### 9.2 `src/content/site.test.ts` validation
- No empty strings; no `TODO`, `lorem`, `xxx` in any visitor-facing string.
- All URLs start with `https://`, `mailto:` or `/`.
- Experience title/org/dates equal `src/content/resume-facts.json`.
- Exactly 8 stack groups with the names in 8.4.
- Nav has 7 entries in the order of section 7.

### 9.3 `github.json` (produced by the pipeline, copied to `src/data/github.json`)
```json
{
  "schemaVersion": 1,
  "generatedAt": "2026-11-30T06:00:00Z",
  "range": { "from": "2026-01-01", "to": "2026-11-29" },
  "calendar": [{ "date": "2026-01-01", "count": 0 }],
  "totals": { "contributions": 0, "commits": 0, "pullRequests": 0, "issues": 0, "reposContributedTo": 0, "starsEarned": 0 },
  "streaks": {
    "current": { "days": 0, "start": null, "end": null },
    "longest": { "days": 0, "start": null, "end": null }
  },
  "activeDays": { "active": 0, "total": 0 },
  "weekday": [0, 0, 0, 0, 0, 0, 0],
  "monthly": [{ "month": "2026-01", "count": 0 }],
  "languages": {
    "bySize": [{ "name": "Python", "pct": 0.0 }],
    "byRepo": [{ "name": "Python", "pct": 0.0 }]
  },
  "tackleBox": { "catches": [{ "title": "", "url": "", "answeredAt": "" }], "open": 0 }
}
```
The site validates this shape at build time (zod or a hand-written guard) and fails the build if invalid. Until the pipeline runs, commit a clearly labelled sample file and show "Data refreshing" in the UI.

### 9.4 `dickson.json`
```json
{ "polynomial": "x^4 - 3x^2 + 1", "n": 4, "k": 1, "roots": [-1.618, -0.618, 0.618, 1.618], "pairs": [[0.618, 1.618], [-0.618, -1.618]] }
```
(the script writes full float precision)

---

## 10. Site architecture (`herryvo06/herryvo06.github.io`)

### 10.1 Stack (D16)
Vite · React 19 · TypeScript (strict; TypeScript 7 type-checks the build, TypeScript 6 stays only for typescript-eslint, D18) · Tailwind CSS v4 · **GSAP + ScrollTrigger** (`@gsap/react`) · React Router (only `/preview` in dev and 404) · Vitest + Testing Library · ESLint + Prettier · `@fontsource/bricolage-grotesque`, `@fontsource/inter`, `@fontsource/jetbrains-mono` · Simple Icons (SVG paths) for tool logos · GitHub Pages via GitHub Actions.
Python 3.12 is used only for `scripts/` (Dickson roots, image conversion).

### 10.2 Repo layout
```
.github/workflows/pages.yml     test → build → deploy (push to main, daily cron, manual)
public/
  resume.pdf  dickson.pdf  og.png  favicon.svg  robots.txt  sitemap.xml  404.html
  img/portrait-400.webp  img/portrait-800.webp
  projects/sea/*.webp
scripts/
  dickson_roots.py              writes src/data/dickson.json
  fetch_github_data.mjs         downloads gold/github.json from herryvo06/herryvo06 into src/data/
src/
  main.tsx  App.tsx
  content/site.ts  content/site.test.ts  content/resume-facts.json
  data/github.json  data/dickson.json  data/schema.ts
  styles/tokens.css  styles/global.css
  lib/gsap.ts  lib/useReducedMotion.ts  lib/useActiveSection.ts  lib/streaks.ts
  components/
    art/            Kingfisher.tsx  Fish.tsx  GoldenFish.tsx  DicksonFish.tsx  Rod.tsx  Lure.tsx
                    LakeScene.tsx  Ripples.tsx  LightShafts.tsx  Particles.tsx  Float.tsx
    nav/            DepthNav.tsx  MobileDepthBar.tsx
    sections/       Hero.tsx  About.tsx  Experience.tsx  TechStack.tsx  Activity.tsx  Projects.tsx  Contact.tsx
    activity/       IsoCalendar.tsx  StatCards.tsx  StatsPanel.tsx  LanguagesBar.tsx
    projects/       FishCard.tsx  CaseStudyDialog.tsx  GhostCard.tsx
    ui/             Button.tsx  Card.tsx  Tooltip.tsx  Dialog.tsx  DepthTag.tsx  SkipLink.tsx  Footer.tsx
  pages/Home.tsx  pages/Preview.tsx (dev only)  pages/NotFound.tsx
design/og.svg                   source of the share image
DESIGN.md  CLAUDE.md  README.md
```

### 10.3 Performance budget
- JS ≤ 180 KB gzip (GSAP included). Fonts: only needed weights, `font-display: swap`, preload the display font.
- No layout shift from the intro (reserve space).
- Images WebP, lazy-loaded below the fold. Large SVG scenes code-split per section.

### 10.4 CI (`.github/workflows/pages.yml`)
- Triggers: `push` to `main`, `schedule` daily at 07:00 UTC (after the pipeline at 06:00), `workflow_dispatch`.
- Steps: checkout → setup Node 22 (npm cache) → `npm ci` → `node scripts/fetch_github_data.mjs` (falls back to the committed `src/data/github.json` if the fetch fails) → `npm run lint` → `npm test -- --run` → `npm run build` → upload Pages artifact → deploy.
- Permissions: `contents: read`, `pages: write`, `id-token: write`.

### 10.5 SEO and sharing
`<title>Herry Vo · Data Engineering</title>`, meta description with the full name, canonical URL, Open Graph + Twitter card (`og.png` 1200×630 rendered from `design/og.svg`: night lake, kingfisher, name), `theme-color #070D1C`, `robots.txt`, `sitemap.xml`.

---

## 11. Data pipeline (`herryvo06/herryvo06`, the profile repo) (D12)

### 11.1 Purpose
Produce `gold/github.json` for the site and render the GitHub profile README from the **same** Gold data, so GitHub and the website always show the same numbers. A real, small medallion pipeline: the site illustrates the architecture it runs on.

### 11.2 Layout
```
.github/workflows/pipeline.yml   daily 06:00 UTC + manual; tests, pipeline, commit outputs
.github/ISSUE_TEMPLATE/bait.yml  Tackle Box issue form (label: bait)
lake/
  __init__.py
  config.py        username, date range (2026-01-01 → today, UTC), paths
  bronze.py        GitHub GraphQL + REST → bronze/YYYY-MM-DD/*.json (raw, untouched)
  silver.py        DuckDB: bronze JSON → typed, deduped Parquet tables
  gold.py          DuckDB SQL: metrics → gold/github.json
  render_readme.py Gold → README.md (templates/README.md.j2)
  streaks.py       pure streak functions (unit-tested)
  run.py           orchestrates bronze → silver → gold → readme
sql/
  silver_*.sql     cleaning queries
  gold_*.sql       metric queries
tests/
  test_streaks.py  test_silver.py  test_gold_schema.py  (fixtures in tests/fixtures/)
bronze/  silver/  gold/        bronze kept 14 days; silver/gold overwritten each run
templates/README.md.j2
pyproject.toml    Python 3.12: duckdb, requests, jinja2, pytest
README.md         generated profile README (same kingfisher identity and numbers as the site)
PIPELINE.md       architecture explanation with the diagram below
```

### 11.3 Flow
```
GitHub GraphQL API ──▶ BRONZE  bronze/<date>/contributions.json, repos.json, issues_bait.json
                        │  raw responses + fetch metadata, never edited
                        ▼
                      SILVER  silver/*.parquet (DuckDB)
                        │  contributions_daily(date, count)
                        │  repos(name, is_private, is_fork, stars)
                        │  repo_languages(repo, language, bytes)
                        │  bait_issues(number, title, state, labels, closed_at, url)
                        │  rules: UTC dates, dedupe, forks excluded from languages,
                        │         private repos → counts only (names dropped)
                        ▼
                      GOLD    gold/github.json (schema 9.3) + README.md
                              SQL: totals, streaks (gaps-and-islands), active days,
                              weekday & monthly, languages by size / by repo,
                              Tackle Box catches (closed issues labelled `caught`)
```

### 11.4 GitHub API
- GraphQL on `user(login: "herryvo06")`: `contributionsCollection(from: "2026-01-01T00:00:00Z", to: <now>)` → `contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }`, `totalCommitContributions`, `totalPullRequestContributions`, `totalIssueContributions`, `totalRepositoriesWithContributedCommits`; `repositories(ownerAffiliations: OWNER, first: 100)` → `name isPrivate isFork stargazerCount languages(first: 10) { edges { size node { name } } }`.
- Tackle Box: REST `GET /repos/herryvo06/herryvo06/issues?labels=bait&state=all`.
- Auth: `GITHUB_TOKEN` in Actions for public data. For private contribution counts, Herry may add a read-only fine-grained PAT secret `LAKE_TOKEN`; private repo names are never written to Silver or Gold.

### 11.5 Tackle Box workflow
- `bait.yml` issue form: title `Bait: <your data question>`, fields: question (required), context (optional), auto-label `bait`.
- Herry answers with a comment containing a small analysis (chart or notebook link), adds label `caught`, closes the issue.
- Gold lists `caught` issues as catches; `open` counts open `bait` issues. Issues labelled `spam` are excluded.

### 11.6 Tests and workflow
- `pytest` runs before the pipeline; if tests or schema validation fail, the job fails and the previous Gold stays.
- The workflow commits `gold/`, `silver/`, the rendered `README.md` and pruned `bronze/` with message `chore(data): refresh lake YYYY-MM-DD`.

---

## 12. Build phases

Each phase: implement → `npm run lint` + `npm test -- --run` + `npm run build` pass → **small commits per meaningful step** (`CLAUDE.md`) → short summary to Herry → wait for approval before the next phase. Never push without Herry's go-ahead.

| Phase | Scope | Done when |
|---|---|---|
| **0 · Reset** | New branch `insight-lake` in the old repo. Remove the old Sông Lam UI (components, art, pages, styles, old docs), keep git history, `public/resume.pdf`, CI basics. Update deps, add GSAP, fonts, tokens, Tailwind theme, `site.ts` skeleton + validation test, `resume-facts.json`. Add new `DESIGN.md`, `CLAUDE.md`, assets (portrait WebP, `dickson.pdf`). | Blank dark page with tokens; lint, tests, build pass. |
| **1 · Kingfisher preview** | `Kingfisher.tsx` with all parts and poses; `/preview` page showing poses, idle blink, pose-switch demo. | **Herry approves the kingfisher.** |
| **2 · Fish, rod, lure** | `Fish`, `GoldenFish`, `DicksonFish`, `Rod`, `Lure` + preview; `dickson_roots.py` → `dickson.json` + test. | Herry approves. |
| **3 · Lake + intro** | `LakeScene`, ripples, light shafts, particles, layer bands; intro timeline (6.2) with skip and reduced motion; lure interaction; Dickson fish path, avoidance, catch, reveal dialog. | Herry approves the hero. |
| **4 · Skeleton + nav** | `Home` with 7 sections in order, scroll-depth background, `DepthNav` + mobile bar, persistent UI, footer, 404. | Nav works by mouse, keyboard, touch. |
| **5 · About + Experience** | 8.2, 8.3. | Facts test passes; Herry reviews copy. |
| **6 · Tech Stack** | 8.4 with tiers, icons, tooltips. | 8-groups test passes. |
| **7 · Projects** | 8.6 cards, case-study dialogs, SEA figures as WebP. | Numbers verified against sources. |
| **8 · Contact + Tackle Box UI** | 8.7, reading catches from `github.json` (sample data until the pipeline runs). | Links verified. |
| **9 · Pipeline repo** | `herryvo06/herryvo06`: section 11 end to end, tests, workflow, profile README, issue form. | Workflow green; `gold/github.json` valid. |
| **10 · Activity section** | 8.5 from real `github.json`; `fetch_github_data.mjs`; daily rebuild in CI. | Numbers match the GitHub profile. |
| **11 · Polish + launch** | Lighthouse, OG image, sitemap, link check, mobile pass, reduced-motion pass, README with architecture diagram. Merge `insight-lake` → `main` only with Herry's go-ahead. | Launch checklist (13) all ticked. |

---

## 13. Quality bar and launch checklist

**Make it yours**
- [ ] Copy-paste test: nobody could mistake this for a template or for the reference sites.
- [ ] Only-me facts on the first screen.
- [ ] Interactive and real: lure + fish, Dickson golden fish, Tackle Box, live pipeline data.

**Top to bottom**
- [ ] Hero: name, role, pitch, CTAs without scrolling.
- [ ] 2 projects written up as case studies: question, data, approach, result, what I'd change.
- [ ] Every project links to a repo or slides.
- [ ] Experience matches résumé and LinkedIn exactly.
- [ ] Contact + up-to-date résumé, repeated in the footer.

**Basics**
- [ ] Deployed automatically from `main` via GitHub Actions; daily refresh works.
- [ ] Checked at 1280, 1440, 1920 and on a phone; Lighthouse targets met.
- [ ] Keyboard only: every interactive element reachable, visible focus ring (`--kf-blue`).
- [ ] Reduced motion: no intro, no loops, everything still reachable.
- [ ] Title, description, OG image set; no broken links; no TODO/placeholder text.

---

## 14. Decision log (interview 2026-11-30)

| # | Decision |
|---|---|
| D1 | Rebuild from scratch: old UI and layout rejected; the first page must hook hard. |
| D2 | Night-lake cross-section style, darker with depth; accents from the kingfisher (electric blue + burnt orange); rod, kingfisher and fish must be beautiful and impressive. |
| D3 | Intro "kingfisher's dive": once, ≤ 4 s, skippable, reduced-motion safe; cursor controls the lure; scroll = dive, each section a depth; Résumé and Contact always on the first screen. |
| D4 | Vertical depth-line navigation on the right edge with a kingfisher icon sliding with scroll; 7 depth anchors; colour by layer; click to dive; pose changes by layer. |
| D5 | Art: code-drawn, rigged SVG; kingfisher first; preview approval before site code; fallback: Herry draws or commissions; no AI images. |
| D6 | Display name "Herry Vo"; all copy English; tagline and facts are drafts; no hometown or Sa Pa details. |
| D7 | About: "The Angler" (portrait, 3 sentences, float keywords) + "Catch Log" (honors, awards, certifications). Portrait provided. |
| D8 | Experience: hook timeline, Now/Before, all 5 roles, résumé-exact, one highlight line + expandable bullets. |
| D9 | Tech stack follows the reference table's categories. |
| D10 | Exactly the 8 reference groups, no extra groups; two tiers: heavily used / regularly used. |
| D11 | GitHub Activity: clear dashboard (isometric calendar, streaks, active days, stats, top languages, refreshed time), Jan 1, 2026 → today; lake theme in colour only. |
| D12 | Two repos; Python + DuckDB medallion pipeline in `herryvo06/herryvo06`, pytest, daily Action, profile README from Gold; site reads `github.json` at build. |
| D13 | Projects: SEA Financial Flows + Dickson research + "More catches coming soon". |
| D14 | Contact: floats (Email, LinkedIn, GitHub, Résumé) + Tackle Box via GitHub issues; Herry answers within ~1 week; no booking link. |
| D15 | Dickson golden fish swims through the real roots of D₄,₁(x) = x⁴ − 3x² + 1 (±φ, ±1/φ); rare, avoids the lure, catchable; reveal-button fallback. Presented at both Rose-Hulman 2026 and WIMIN 2026. |
| D16 | Vite + React + TS + Tailwind + GSAP; top priority: a beautiful, impressive UI. |
| D17 | (2026-11-30, Phase 0 review) Tools missing from Simple Icons get custom hand-built glyphs instead of monograms. |
| D18 | (2026-11-30, Phase 0 review) Vitest 5 + jest-dom 8; TypeScript 7 for the build type-check, TypeScript 6 kept for ESLint until typescript-eslint supports TS 7. |

---

## 15. Open TODOs for Herry

| # | Item | Needed by |
|---|---|---|
| T1 | Fix résumé links (LinkedIn → `linkedin.com/in/herryvo`, GitHub → `github.com/herryvo06`); add WIMIN 2026; replace `public/resume.pdf`. | launch |
| T2 | Confirm LinkedIn shows the same 5 roles, titles and dates. | launch |
| T3 | Final tagline and rotating facts. | launch (drafts allowed meanwhile) |
| T4 | Final 3-sentence About bio (or approve the draft). | Phase 5 |
| T5 | Years for honors and certifications (Catch Log). | Phase 5 (hidden until filled) |
| T6 | Tier (heavy / regular) and `enabled` for each tool. | Phase 6 |
| T7 | SEA "What I'd change" next step. | Phase 7 |
| T8 | Reply-time promise on Contact. | Phase 8 |
| T9 | Optional `LAKE_TOKEN` (read-only PAT) to include private contribution counts. | Phase 9 |
