# Chai voice setup for Windows. Free and local: installs open-source voice models on this PC.
#   Right-click > Run with PowerShell, or:
#   powershell -ExecutionPolicy Bypass -File voice\setup.ps1 -Engines kokoro,parler,chatterbox,voxcpm
param(
  [string]$Engines = "kokoro,parler,chatterbox,voxcpm"  # also: svara
)
$ErrorActionPreference = "Continue"   # pip prints notices on stderr; do not treat them as fatal
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path
$Root = Split-Path -Parent $Here
Set-Location $Root

function Say($m) { Write-Host "`n== $m" -ForegroundColor Yellow }
function Have($c) { return [bool](Get-Command $c -ErrorAction SilentlyContinue) }

Say "Checking tools"
if (-not (Have "py")) {
  Write-Host "Python launcher not found. Installing Python 3.11 with winget..."
  winget install -e --id Python.Python.3.11 --accept-source-agreements --accept-package-agreements
  Write-Host "Close this window, open a new one, and run setup again." -ForegroundColor Cyan; exit 1
}
& py -3.11 --version
if ($LASTEXITCODE -ne 0) {
  winget install -e --id Python.Python.3.11 --accept-source-agreements --accept-package-agreements
  Write-Host "Python 3.11 installed. Close this window, open a new one, and run setup again." -ForegroundColor Cyan; exit 1
}
if (-not (Have "ffmpeg")) { winget install -e --id Gyan.FFmpeg --accept-source-agreements --accept-package-agreements }
if (-not (Have "git")) { winget install -e --id Git.Git --accept-source-agreements --accept-package-agreements }
if (-not (Have "node")) { winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements }

$gpu = $false
if (Have "nvidia-smi") {
  $g = & nvidia-smi --query-gpu=name,memory.total --format=csv,noheader
  if ($LASTEXITCODE -eq 0 -and $g) { $gpu = $true; Write-Host "NVIDIA GPU: $g" -ForegroundColor Green }
}
if (-not $gpu) { Write-Host "No NVIDIA GPU found: models will run on the CPU (Kokoro is the best fit)." }
$torchIndex = if ($gpu) { "https://download.pytorch.org/whl/cu124" } else { "https://download.pytorch.org/whl/cpu" }

$pkgs = @{
  "kokoro"     = @('"kokoro>=0.9.4"', 'soundfile', 'numpy', 'psutil')
  "parler"     = @('git+https://github.com/huggingface/parler-tts.git', 'soundfile', 'psutil', 'sentencepiece', '"protobuf>=5.28"')
  "chatterbox" = @('chatterbox-tts', 'psutil')
  "voxcpm"     = @('voxcpm', 'soundfile', 'psutil')
  "svara"      = @('snac', 'tokenizers', 'huggingface_hub', 'soundfile', 'numpy', 'psutil')
}

foreach ($e in $Engines.Split(",")) {
  $e = $e.Trim(); if (-not $pkgs.ContainsKey($e)) { continue }
  Say "Installing $e (its own environment, so versions don't clash)"
  $env = Join-Path $Here "envs\$e"
  if (-not (Test-Path $env)) { & py -3.11 -m venv $env }
  $py = Join-Path $env "Scripts\python.exe"
  & $py -m pip install --upgrade pip --quiet
  & $py -m pip install torch torchaudio --index-url $torchIndex --quiet
  foreach ($p in $pkgs[$e]) { & $py -m pip install $p --quiet }
  if ($e -eq "svara") {
    # llama.cpp runs the small GGUF copy of Svara; ready-made Windows builds, so no compiler is needed.
    $llIndex = if ($gpu) { "https://abetlen.github.io/llama-cpp-python/whl/cu124" } else { "https://abetlen.github.io/llama-cpp-python/whl/cpu" }
    # 0.3.4 is the last build made for ordinary AVX2 CPUs; newer builds crash on many PCs (Windows error 0xc000001d).
    & $py -m pip install "llama-cpp-python==0.3.4" --only-binary llama-cpp-python --extra-index-url $llIndex --force-reinstall --no-deps --quiet
    & $py -m pip install typing-extensions numpy diskcache jinja2 --quiet
    & $py -c "import llama_cpp;print('  llama.cpp', llama_cpp.__version__, '| GPU offload:', llama_cpp.llama_supports_gpu_offload())"
  }
  if ($gpu) {
    # Some packages pin a torch version and pull the CPU build; put the GPU build of that same version back.
    $tv = (& $py -c "import torch;print(torch.__version__.split('+')[0])")
    $cuda = (& $py -c "import torch;print(torch.cuda.is_available())")
    if ($cuda -ne "True") { & $py -m pip install --force-reinstall "torch==$tv" "torchaudio==$tv" --index-url $torchIndex --quiet }
  }
  & $py -c "import torch;print('  torch', torch.__version__, '| GPU:', torch.cuda.is_available())"
}

if ($Engines -match "parler") {
  Say "Indic Parler-TTS needs a free Hugging Face account"
  Write-Host "1) Open https://huggingface.co/ai4bharat/indic-parler-tts and click 'Agree and access'."
  Write-Host "2) Make a read token at https://huggingface.co/settings/tokens"
  Write-Host "3) Run:  voice\envs\parler\Scripts\huggingface-cli login   and paste the token."
}

Say "Checking this computer"
& (Join-Path $Here "envs\kokoro\Scripts\python.exe") voice\hw.py 2>$null
if ($LASTEXITCODE -ne 0) { & py -3.11 voice\hw.py }

Say "Done"
Write-Host "Next: make the comparison samples (first run downloads each model, a few GB):"
Write-Host "   py -3.11 voice\compare.py"
Write-Host "Then open the voice studio:"
Write-Host "   py -3.11 voice\server.py"
