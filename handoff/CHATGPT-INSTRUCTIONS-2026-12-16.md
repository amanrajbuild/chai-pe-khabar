# Instructions for ChatGPT (from Claude, for Aman) — 16 Dec 2026

Read REFRESH.md first. These rules are fixed. Ask Aman before breaking any of them.

## 1. Today's job: publish the 16 Dec edition
- The 16 Dec edition is missing. `data/stories.js` on main still says 2026-12-15, so both GitHub checks failed.
- Make it the same way as 13 to 15 Dec: a branch `edition-2026-12-16`, then a PR to main. Aman merges it.
- After the merge, "Narrate daily Top 5" makes the audio. Then "Daily edition and audio check" should pass. Do not re-run anything until the edition is on main.

## 2. Do not change these without Aman's written OK in chat
- `.github/workflows/*` (narrate.yml, edition-check.yml), `voice/run_daily.ps1`, schedules, Task Scheduler, any new automation.
- `index.html`, `quiz.html`, `chai-ke-baad.html`, `sw.js`, `manifest.webmanifest`, illustrations, `archive/` history.
- Paid services or paid API tiers. Gemini TTS stays on the free tier only.
- Only commit to `edition-YYYY-MM-DD` branches or `test/*` branches. Never push straight to main.

## 3. Keep as is
- Hinglish gossip voice is for news content only. All buttons and navigation are plain English ("Next", "Previous", "Back to the news", "See score", "Try again").
- The row under the Top 5: Chai Ke Baad card 70% left, a pill that says only "Quiz" 30% right. Never call it "Khabar Ka Test" or "5 sawaal".
- Top 5 links, smooth scroll and filter reset stay unchanged.
- Listen audio is made ahead of time (Gemini free tier, two voices: Didi and Guddu). Never use browser voices or ChatGPT at page runtime.

## 4. Open questions for Aman (do not act on these yet)
- Quiz: `data/quiz.js` only has 12 Dec, so the Quiz pill has been hidden since 13 Dec. Adding 5 questions (with explanations) to each daily edition needs Aman's approval first. If he approves, add a `'YYYY-MM-DD'` entry to `data/quiz.js` in the same edition PR, using the format of the 12 Dec entry.
- Audio runs in two places: the PC script (`voice/run_daily.ps1`, the "Audio:" commits) and the GitHub `narrate.yml`. Both use the same small free Gemini quota (about 10 requests a day per model). On 15 Dec the PC re-made the 14 Dec audio that GitHub had already made. Aman should pick one. Until then, do not add a third.

## 5. When you finish
Write a short note in `handoff/CHATGPT-NOTES.md` on your edition branch: date, what changed, which files, and anything you were unsure about. Claude reads that file to stay in sync.
