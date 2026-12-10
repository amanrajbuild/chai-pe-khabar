# One-time GitHub connection for the daily voice, without the sign-in window.
# Paste a fine-grained token that can only write to this one repo. It is saved in Windows Credential Manager
# (the same place Git keeps logins) and is never shown or written to a file.
$ErrorActionPreference = "Continue"
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path
$Root = Split-Path -Parent $Here
Set-Location $Root
$check = Join-Path (Split-Path -Parent $Root) "github-check.txt"
git config credential.helper manager
git config credential.https://github.com.username amanrajbuild
for ($i = 0; $i -lt 3; $i++) {
  $sec = Read-Host "  Paste your GitHub token (right-click to paste; nothing shows, that's normal), then press Enter" -AsSecureString
  $tok = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)).Trim()
  if ($tok.Length -lt 20) { Write-Host "  That looks too short. Copy the whole token and try again." -ForegroundColor Yellow; continue }
  "protocol=https`nhost=github.com`nusername=amanrajbuild`npassword=$tok`n" | git credential approve
  $tok = $null
  $env:GIT_TERMINAL_PROMPT = "0"; $env:GCM_INTERACTIVE = "never"
  git push --dry-run origin HEAD:refs/heads/main *> $null
  if ($LASTEXITCODE -eq 0) {
    "OK: GitHub connected; the PC can send the daily audio." | Set-Content $check
    Write-Host "`n  OK: GitHub is connected. The PC can now send the daily audio." -ForegroundColor Green
    exit 0
  }
  "protocol=https`nhost=github.com`nusername=amanrajbuild`n" | git credential reject
  Write-Host "  GitHub did not accept that token. Check it has 'Contents: Read and write' for chai-pe-khabar, then paste again." -ForegroundColor Yellow
}
"NOT OK: no working GitHub token after 3 tries." | Set-Content $check
exit 1
