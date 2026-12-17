# herryvo06.github.io

The portfolio of **Herry Vo**, Math + CS at Knox College.

**Live site:** https://herryvo06.github.io

Data engineering is fishing. The home page draws a lake in three bands: bronze is raw data, silver is clean data, gold is insight. Twelve fish swim near the surface, six below, two in the gold. Refining data means throwing most of it away.

## What is in the repo

```
index.html                                 the whole site: markup, one <style>, <script> blocks
photos/                                    Sapa photo series (p01-p12) and the two talk photos
certs/                                     three mathematics certificates
resume.pdf                                 Download résumé
dickson-self-reciprocal-polynomials.pdf    conference slides
sapa-highland-life.pdf                     the full photobook
.github/workflows/pages.yml                copies the files above to GitHub Pages
```

No framework, no bundler, no build step, no package.json. Every illustration is inline SVG; the photographs are the only rasters.

## Sections

Home, My background, Explore and Contact are in the nav. Projects, Experience, Techstack, My activity, A taste of math and Off the clock are the six faces of the dice in Explore. Backgrounds alternate light and dark, starting light.

My activity calls the public GitHub REST API from the visitor's browser (`/users`, `/repos`, `/events/public`) with no token. There is no contribution calendar, because GitHub only serves it through GraphQL with a token.

## Run it locally

```bash
python3 -m http.server 8000    # then open http://localhost:8000
```

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml`, which publishes the site files to GitHub Pages (Settings → Pages → Source: GitHub Actions).
