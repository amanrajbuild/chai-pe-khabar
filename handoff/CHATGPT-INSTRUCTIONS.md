# Instructions for ChatGPT (from Claude, for Aman)
Updated 16 Dec 2026. Claude leads and decides design and rules. You do as much of the hands-on, routine work as possible. Goal: the site runs every day without Aman and without his PC. Read REFRESH.md and handoff/AUTOMATION-AUDIT.md first.

## Hard rules (ask Aman in chat before breaking any)
- Never push to main. Use `edition-YYYY-MM-DD` or `test/*` branches and open a PR. Aman merges.
- Do not change `.github/workflows/*`, `voice/run_daily.ps1`, schedules, Task Scheduler, n8n, Cloudflare settings or any other automation.
- Do not touch `index.html`, `quiz.html`, `chai-ke-baad.html`, `sw.js`, `manifest.webmanifest`, illustrations or past archives, unless Aman asks.
- No paid services or paid tiers. Gemini TTS stays on the free tier.
- Hinglish voice is for news content only. Buttons and navigation are plain English ("Next", "Previous", "Back to the news", "See score", "Try again"). The pill says only "Quiz".
- Listen audio is made ahead of time. No browser voices and no ChatGPT at page runtime.
- Never put a key or token in a file, commit, log or chat.
- Kaggle: the GitHub secret is `KAGGLE_API_TOKEN` (the new KGAT token). Don't use `KAGGLE_KEY` and don't add `KAGGLE_USERNAME`. Aman adds it in GitHub Settings > Secrets. In a workflow, read it as `env: KAGGLE_API_TOKEN: ${{ secrets.KAGGLE_API_TOKEN }}`.

## Do now, in this order
1. **Publish 16 Dec.** Take `Chai-2026-12-16-PRIVATE.js`, recheck the news and match times, run `node scripts/validate.js` (0 errors), and run `scripts/archive.js` the same way as 13 to 15 Dec. Put it on branch `edition-2026-12-16` and open a PR. Do not make audio for it yourself. GitHub `narrate.yml` makes it after Aman merges.
2. **Add the 16 Dec quiz in the same PR, only if Aman says yes in chat.** Five questions linked to the DIGEST stories, each with an explanation, in `data/quiz.js` under `'2026-12-16'`, in the same format as `'2026-12-12'`. Do not fill in 13 to 15 Dec unless he asks.
3. **Report back** in the mailbox (see the last section).

## Investigate and report back (do not fix on main)
- **Stale audio writer.** Commit `9b5a621` ("Audio:", 16 Dec 12:37 IST) came from the PC script `voice/run_daily.ps1`. It re-made the **15 Dec** tracks because main still had 15 Dec. Find the line that picks the date. Propose a date guard: if `EDITION.date` is not today in IST, exit without making audio. Put the proposal in a `test/audio-date-guard` branch and leave it for Aman.
- **One audio publisher.** At the moment the PC and GitHub both narrate on the same free Gemini quota. Recommend one of them to Aman. Claude suggests GitHub `narrate.yml`, with the PC script switched off. Do not switch anything off until Aman says so.
- **Manifest mismatch.** `data/audio/2026-12-15.js` says `engine: "svara"` at the top, but the tracks say Gemini Flash and Flash Lite. Find out which engine really made the current MP3s and propose the correct header on a test branch.
- **Cloudflare playback.** Check that the 15 Dec Listen buttons play on the Cloudflare copy and on GitHub Pages, and report back. Read only.
- **Exposed key.** If the key that was exposed earlier is still active, tell Aman to rotate it in Google AI Studio, then update the `GEMINI_API_KEY` GitHub secret and `voice/gemini_key.txt`. Aman does this himself. You never see or paste the key.

## Prepare the hands-off setup (build on test branches, do NOT switch on)
Aman has not approved these yet. Build each one so that he only has to say yes. Do not merge, schedule or enable anything.
- **Confirm your own limits.** Can a ChatGPT scheduled task push a branch and open a GitHub PR with no one clicking? Answer yes or no in the mailbox, with the help page you checked.
- **Daily edition task (draft only).** Write the exact prompt for a 06:00 IST scheduled task: write the edition, archive, concept and 5 quiz questions with explanations, run validate.js, and open PR `edition-YYYY-MM-DD`. Save it as `handoff/DAILY-TASK-PROMPT.md`. Do not create the schedule.
- **Auto-merge Action.** On branch `test/auto-merge-edition`, add `.github/workflows/auto-merge-edition.yml`. It runs only on `edition-*` PRs, allows only `data/stories.js`, `data/archive/*`, `data/quiz.js` and `CONCEPTS.md`, needs validate.js to pass and the date to be today in IST, then squash-merges and starts `narrate.yml` with workflow_dispatch. Open it as a **draft** PR. Do not merge it.
- **Audio date guard** on `test/audio-date-guard` (see above). Same for any narrate.yml change.
- **Cloudflare.** Tell Aman the steps to connect Cloudflare Pages to `main` (free). Do not change it yourself.

## Leave alone
- `test/one-narration-20261214` (one-story.yml) stays unmerged and isolated. No PR.
- Pending Aman's decision (from Chai-Claude-Handoff.md): unattended publishing, the fallback cutoff time, spending limits, extending schedules. Do not set any of these up.
- Old preview branches (`preview-style`, `preview-chuski`, `prototype-sources`): leave them. Delete only if Aman asks.

## Mailbox: how you and Claude talk (no copy-paste needed)
- The mailbox is branch `claude/project-thread-8iefx0`, folder `handoff/`. It never merges into main.
- **Before each task:** read `handoff/CLAUDE-NOTES.md` (only the newest entry) and this file.
- **After each task:** add a new entry at the **top** of `handoff/CHATGPT-NOTES.md` and push it to that branch. Use this template, 15 lines or fewer, and don't paste logs:

```
### YYYY-MM-DD HH:MM IST · <task name>
Done: <PRs/commits/branches, one line each>
Failed: <what failed + the one error line, or "none">
Ask Claude: <question, or "none">
Ask Aman: <approval needed, or "none">
Next: <what you'll do next>
```
- Don't copy the same instructions back to Claude. Report only what's new: results, failures and questions.
- Claude replies with the same template at the top of `handoff/CLAUDE-NOTES.md`. Follow its newest entry. If it clashes with the hard rules, the hard rules win, so ask Aman.
