# Link check: canonical URLs

Checked on 2026-11-30 with `curl -sIL -A "Mozilla/5.0" -o /dev/null -w "%{http_code}"`.

Source: the canonical-links table at the top of `DESIGN.md`. Section 2 of `DESIGN.md` has no URLs and no subsections 2.2 or 2.3, so this table is the only list of canonical URLs in the file.

| URL | Type | HTTP status | Date checked | Note |
|---|---|---|---|---|
| https://herryvo06.github.io | Website | 200 | 2026-11-30 | OK. |
| https://github.com/herryvo06 | GitHub | 200 | 2026-11-30 | OK. |
| https://www.linkedin.com/in/herryvo/ | LinkedIn | 405 (HEAD) | 2026-11-30 | LinkedIn rejects HEAD requests. A GET returns 999, which is LinkedIn's bot block. Check this one in a browser. |
| https://herryvo06.github.io/resume.pdf | Résumé | 200 | 2026-11-30 | OK on the live site. |
| syquocuyvo@gmail.com | Email | not HTTP | 2026-11-30 | `mailto:` link, not checked with HTTP. |

Not in this table: the SEA repo link, the LinkedIn post and the Dickson and Tackle Box URLs. They appear in other parts of `DESIGN.md`, not in the canonical-links table.
