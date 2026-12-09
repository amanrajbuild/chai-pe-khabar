# Daily: fetch the new edition, make its audio with the chosen voice, publish it.
# Schedule it once (after the 6:35 AM news refresh), from PowerShell:
#   schtasks /Create /SC DAILY /ST 07:15 /TN "ChaiPeKhabarVoice" /TR "powershell -ExecutionPolicy Bypass -File `"$PWD\voice\run_daily.ps1`""
$ErrorActionPreference = "Continue"   # pip prints notices on stderr; do not treat them as fatal
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path
$Root = Split-Path -Parent $Here
Set-Location $Root
$log = Join-Path $Here "daily.log"
"--- $(Get-Date -Format 'yyyy-MM-dd HH:mm')" | Add-Content $log
git checkout main 2>&1 | Add-Content $log
git pull --ff-only 2>&1 | Add-Content $log
py -3.11 voice\build_edition.py 2>&1 | Add-Content $log
git add audio data/audio 2>&1 | Add-Content $log
$date = (Get-Content data\stories.js -Raw | Select-String "date:\s*'([0-9-]+)'").Matches[0].Groups[1].Value
git commit -m "Audio: $date" 2>&1 | Add-Content $log
git push 2>&1 | Add-Content $log
