# Chai Pe Khabar

A one-page, personal daily news explainer in simple Hinglish with small animated graphics.
No backend, no build step. Open `index.html` in a browser, or host the folder on any static host.

```
index.html          layout, styles, renderers (rarely changes)
data/stories.js     the day's content (rewritten every refresh)
scripts/validate.js schema and style checks for stories.js
REFRESH.md          how a daily run writes stories.js (rules and schema)
```

## Run locally

Open `index.html`. To check the data: `node scripts/validate.js`.

## Deploy (GitHub Pages)

1. Push this folder to a GitHub repo, branch `main`.
2. Settings, Pages, "Deploy from a branch", `main`, `/ (root)`.
3. The page is then public to anyone who has the link. Free Pages needs a public repo.

Any other static host (Netlify, Vercel, Cloudflare Pages) works the same way: upload the folder.

## Status

- Page built and tested at phone and desktop width. First edition: 2 Dec 2026, 31 stories.
- Not yet pushed: the GitHub account is not connected to Claude.
- Daily refresh: planned as a scheduled task that follows `REFRESH.md`. Not created yet.
