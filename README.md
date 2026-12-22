# Chai Pe Khabar

A one-page, personal daily news explainer in simple Hinglish with small animated graphics.
No backend, no build step. Open `index.html` in a browser, or host the folder on any static host.

```
index.html          layout, styles, renderers (rarely changes)
data/stories.js     the day's content (rewritten every refresh)
data/archive/       one file per past edition + index.js (powers the date picker)
scripts/validate.js schema and style checks for stories.js
scripts/archive.js  saves the current edition into data/archive/
REFRESH.md          how a daily run writes stories.js (rules and schema)
CONCEPTS.md         topic bank for Chai Ke Baad, the daily concept
drive.html          drive mode: plays the day's story MP3s back to back (no daily change needed)
chai-ke-baad.html   the Chai Ke Baad page (reads CONCEPT from the edition)
```

## Run locally

Open `index.html`. To check the data: `node scripts/validate.js`.

## Deploy (GitHub Pages)

1. Push this folder to a GitHub repo, branch `main`.
2. Settings, Pages, "Deploy from a branch", `main`, `/ (root)`.
3. The page is then public to anyone who has the link. Free Pages needs a public repo.

Any other static host (Netlify, Vercel, Cloudflare Pages) works the same way: upload the folder.

## Where it lives

- Repo: `amanrajbuild/chai-pe-khabar` (public, branch `main`)
- Live: https://amanrajbuild.github.io/chai-pe-khabar/ (GitHub Pages, deploys from `main` root)

## Status

- First edition: 2 Dec 2026, 31 stories. Live since 9 Dec 2026.
- Daily refresh: a scheduled task follows `REFRESH.md` every morning and pushes a new `data/stories.js`.
