# Link check: canonical URLs (DESIGN.md 2.2)

Checked on 2026-11-30 with `curl -sL -A "Mozilla/5.0" -o /dev/null -w "%{http_code}"`.

| | URL | Status | Note |
|---|---|---|---|
| Website | https://herryvo06.github.io | 200 | Still serves the old site until `insight-lake` is merged. |
| GitHub | https://github.com/herryvo06 | 200 | |
| LinkedIn | https://www.linkedin.com/in/herryvo/ | 999 | LinkedIn's bot block; check in a browser. |
| Email | mailto:syquocuyvo@gmail.com | not HTTP | |
| Résumé | https://herryvo06.github.io/resume.pdf | 200 | |
| Dickson slides | https://herryvo06.github.io/dickson.pdf | 404 | Expected: `public/dickson.pdf` exists on `insight-lake` but is not deployed yet. |
| SEA project repo | https://github.com/herryvo06/Southeast-Asia-Financial-Flows-Analytics | 200 | |
| Tackle Box issues | https://github.com/herryvo06/herryvo06/issues | 200 | |
| Tackle Box new bait | https://github.com/herryvo06/herryvo06/issues/new?template=bait.yml | 200 | The page loads, but the form only works once `bait.yml` is on the profile repo's default branch. |
| Site source | https://github.com/herryvo06/herryvo06.github.io | 200 | |
