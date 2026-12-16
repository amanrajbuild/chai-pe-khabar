# Can Chai Pe Khabar run without Aman or his PC? (16 Dec 2026)

Short answer: **not yet.** The hosting, audio and checks are already online. Two steps still need a person: writing the edition, and merging it. One step still runs on the PC (the "Audio:" commits).

## What runs today

| Step | Where it runs | Needs Aman or the PC? |
|---|---|---|
| Write the edition, archive and concept | ChatGPT chat. The private-draft schedule ran 13 to 16 Dec and has ended. | **Yes.** Someone has to start it, and the schedule has run out. |
| Open the edition PR | ChatGPT, using Aman's GitHub | **Yes**, every day |
| Merge into main | Aman clicks Merge | **Yes**, every day |
| Quiz (5 questions) | Added by hand. Only 12 Dec has questions. | **Yes** |
| Listen audio | GitHub `narrate.yml` (Gemini free tier, 07:07 IST + on push) **and** the PC `run_daily.ps1` (7:15 AM) | The PC is not needed, but it still runs and overwrites audio (9b5a621) |
| Checks | GitHub `edition-check.yml`, 07:17 IST | No |
| GitHub Pages | Builds by itself from main | No |
| Cloudflare copy | Not set up in the repo. Needs checking in the Cloudflare dashboard. | Not known |

## Proposed hands-off setup (all free, NOT switched on until Aman approves)

1. **News: ChatGPT scheduled task, about 06:00 IST.** It writes `stories.js`, the archive, the concept and 5 quiz questions, runs `validate.js`, and opens PR `edition-YYYY-MM-DD`. ChatGPT has to confirm that its scheduled tasks can push to GitHub and open a PR without someone clicking. If they can't, this step stays semi-manual (Aman says "go" once).
2. **Merge: a new GitHub Action, `auto-merge-edition.yml`.** On an `edition-*` PR it checks that only allowed data files changed (`data/stories.js`, `data/archive/*`, `data/quiz.js`, `CONCEPTS.md`), that `validate.js` passes, and that the date is today in IST. If all three pass, it squash-merges. Anything else waits for Aman.
3. **Start the audio straight after the merge.** A merge made by the Action's own token does not start other workflows on push, so the auto-merge Action must start `narrate.yml` with `workflow_dispatch`. The 07:07 IST schedule stays as a backup.
4. **One audio publisher.** Keep GitHub `narrate.yml` and turn off the PC Task Scheduler entry ("7 Turn on daily voice.cmd"). Then the PC is not needed at all.
5. **Fallback cutoff.** If there's no merged edition by 09:00 IST, yesterday's edition stays up. `edition-check` fails, and GitHub emails Aman. That alert is free.
6. **Cloudflare.** Connect Cloudflare Pages to the repo on `main` (free) so that it deploys by itself, then check that Listen plays there.
7. **Key and limits.** Rotate the old exposed Gemini key and keep the free tier only. The Actions minutes are free because the repo is public.

## What Aman needs to approve
A. ChatGPT daily scheduled edition task · B. the auto-merge Action (unattended publishing) · C. turning off the PC audio task · D. the 09:00 IST fallback cutoff · E. daily quiz in the edition · F. connecting Cloudflare to main.
