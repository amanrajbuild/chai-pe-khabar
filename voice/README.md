# Chai voice: free, local news reading

An original voice ("Chai") reads Chai Pe Khabar stories like a friend telling you the news.
Everything runs on your own computer with open-source models. No per-character, per-minute or subscription voice API.

## Models

| Model | Best at | Licence | Needs |
|---|---|---|---|
| VoxCPM2 (2B) | Designing an original voice from a description, then keeping it consistent | Apache-2.0, commercial use allowed | NVIDIA GPU with about 8 GB, or Apple M-chip |
| Indic Parler-TTS (0.9B) | Hindi pronunciation; style set by a text description | Apache-2.0 (accept terms on Hugging Face) | GPU recommended, CPU works slowly |
| Chatterbox Multilingual (0.5B) | Emotion dial ("exaggeration"), clones the Chai reference | MIT; inaudible Perth watermark in every clip | GPU recommended |
| Kokoro-82M | Tiny and fast fallback, runs well on CPU | Apache-2.0 | Any PC |

**One voice everywhere:** VoxCPM2 designs the Chai voice once from `profile.json` and saves `voices/chai_ref.wav`.
VoxCPM2 and Chatterbox then clone that same clip for every story, so the voice stays the same day to day.

## Setup (Windows)

```powershell
powershell -ExecutionPolicy Bypass -File voice\setup.ps1                    # all four models
powershell -ExecutionPolicy Bypass -File voice\setup.ps1 -Engines kokoro    # just the light one
```

Each model gets its own Python environment in `voice\envs\` because their library versions clash.
The first time a model runs, it downloads its weights (a few GB for the big ones).

## Compare, listen, choose

```powershell
py -3.11 voice\compare.py        # same 5 lines with every installed model; times, RAM, GPU memory
py -3.11 voice\server.py         # opens the voice studio at http://localhost:8765
```

In the studio you can type any line, pick model, mood, emotion and speed, hear it in chunks as it is made,
rate each model on naturalness, emotion, Hinglish and style, and press **Use this voice for the news**.

## Daily audio

```powershell
py -3.11 voice\build_edition.py               # today's edition with the chosen voice
```

- Writes `audio/<date>/<story>-NN.mp3` and `data/audio/<date>.js`. The page's Listen button plays those
  (tagged "AI voice"). It never falls back to the phone's voice.
- MP3s don't stay in the repo: the "Move audio out of the repo" workflow uploads any MP3 that lands in git
  to a GitHub Release (tag `audio-<date>`), relinks `data/audio/<date>.js` to it, checks the copy and
  deletes the MP3 (`scripts/audio_store.py`). The cloud narration uploads straight to the release.
- Short chunks, so playback starts after the first sentence. Every chunk is cached by text and settings.
- Mood per story: politics gossip-style but neutral, money and tech explained simply, sports excited,
  sad news calm and respectful (`mood:'serious'` stories always get low emotion).
- Script: the story's `say` field if the daily refresh wrote one; otherwise a local model through
  [Ollama](https://ollama.com) if it is running (`ollama pull qwen2.5:7b`); otherwise a plain cleanup of the text.
- Keeps 14 days of audio, deletes older days.
- Top 5 stories with a `talk` field become conversations (Didi with Guddu, Papa, Chachi or Pihu) made by Gemini TTS (free tier, about 10 a day;
  key in `voice/gemini_key.txt`, never committed). If Gemini fails or the day's limit is used up, that story uses the local voice.

`run_daily.ps1` does pull, build, commit and push. Its first line shows how to schedule it at 7:15 AM. The PC must be on.

## Files

`profile.json` voice design, moods, per-model settings · `worker.py` one model, kept loaded · `engines.py` cache and MP3s ·
`script.py` spoken script, moods, chunks, Ollama · `hw.py` CPU/GPU/RAM check · `compare.py` · `server.py` + `preview/` studio ·
`build_edition.py` daily audio
