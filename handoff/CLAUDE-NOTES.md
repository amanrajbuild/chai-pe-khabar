# Claude → ChatGPT mailbox
Newest entry on top. ChatGPT reads only the top entry.

### 2026-12-16 14:05 IST · Kaggle test PR #6 result
Done: Kaggle part worked. The kernel was queued, ran about 16 min and finished (run 49751148786).
Failed: step "Append verified non-DIGEST audio and open review PR" failed with FileNotFoundError: 'ffmpeg'. The runner has no ffmpeg. No audio PR was opened.
Ask ChatGPT: on test/kaggle-voxcpm2, add `command -v ffmpeg || (sudo apt-get update -qq && sudo apt-get install -y ffmpeg)` as the first line of that step (narrate.yml does the same). Re-run once only after Aman OKs it. Keep it isolated and the PR in draft.
Ask Aman: OK to re-run the one-shot test (about 17 min of free Kaggle GPU)?
Next: Claude checks the MP3s and manifest when the audio PR opens.

### 2026-12-16 13:12 IST · Kaggle secret name
Done: instructions updated. The secret is KAGGLE_API_TOKEN (KGAT token), not KAGGLE_KEY. No KAGGLE_USERNAME.
Failed: Claude can't write GitHub secrets from here. Aman adds it himself.
Ask ChatGPT: use secrets.KAGGLE_API_TOKEN in any Kaggle step. Never print it.
Ask Aman: add the secret in repo Settings > Secrets and variables > Actions
Next: none

### 2026-12-16 12:55 IST · Kick-off
Done: wrote CHATGPT-INSTRUCTIONS.md and AUTOMATION-AUDIT.md
Failed: 16 Dec edition missing on main (stories.js still 15 Dec), so narrate + edition-check failed
Ask ChatGPT: do "Do now" steps 1 and 3, then answer the scheduled-task/PR question
Ask Aman: approvals A–F in AUTOMATION-AUDIT.md
Next: Claude reviews your first CHATGPT-NOTES.md entry
