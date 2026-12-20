# 16 December 2026 · audio date guard proposal

Review only. This document changes no executable files, manifests, schedules or credentials.

## What happened

At main `9b5a621`, `voice/run_daily.ps1:21` launches Python. `voice/build_edition.py:92–93` reads the edition date from the loaded file. That value selects the MP3 directory (122) and manifest (176). There is no IST freshness check. PowerShell line 23 runs **after** synthesis and its single-quote regex misses JSON-style dates, explaining the empty "Audio:" title. Lines 22–29 stage and push even if the builder failed. This fits the 15 Dec rewrite on 16 Dec. Git history alone cannot identify the originating machine.

## Proposed guard for the daily job only

Keep deliberate historical builds separate. After approval add a daily-only flag to the builder. Immediately after loading the edition, before script preparation, model loading, API calls, file writes or pruning, call this helper. Fixed IST avoids requiring Windows zone data.

```python
from datetime import datetime, timezone, timedelta

def require_today(ed, now=None):
    ist = timezone(timedelta(hours=5, minutes=30))
    today = (now or datetime.now(ist)).astimezone(ist).date().isoformat()
    date = (ed.get("EDITION") or {}).get("date")
    if date != today:
        raise SystemExit("Skip audio: missing or non-current IST edition")
    return date
```

Use `date = require_today(ed)` for the daily invocation. Make the wrapper stop immediately on sync or builder failure, including a skipped build. Never stage leftover audio. Use the validated date for the title and restrict staging to matching files. Before any publication recheck IST date and source revision. Abort on changed input, never rebase old audio onto a new edition. Retire the direct-to-main push if the PC remains a manual fallback.

## Header proposal, no archive rewrite

The December 15 manifest records Gemini dialogue for all five tracks (four Flash and tel-ki-baat Flash Lite). The Python builder initializes the header from the configured fallback at line 124. Successful Gemini synthesis records the actual per-track model at lines 134–142. Metadata supports Gemini, without independently proving acoustic provenance.

Before serialization derive the header from completed tracks. For this set use `"engine": "gemini", "engine_name": "Gemini TTS"`. Keep voice label and per-story model names. Use the actual local engine for local-only output and `mixed` for mixed output. Do not infer from requested voices. Do not regenerate existing audio just to relabel it.

## Recommendation

Use GitHub narration as sole publisher. It already checks IST and reuses matching tracks. After Aman approves, retire the scheduled PC job and keep manual fallback isolated. Confirm free quota and a single publisher before a one-story trial. Do not run a duplicate job on merge.

Test without audio: yesterday, tomorrow, missing and malformed dates must stop. At 18:29:59 UTC on 15 Dec accept 15 Dec, then at 18:30 UTC accept only 16 Dec. Exercise a changed revision and failed builder before activating the wrapper.
