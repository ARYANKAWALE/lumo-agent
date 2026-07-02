#Requires -Version 5.1
<#
.SYNOPSIS
  Install Lumo natively on Windows (PowerShell).

.DESCRIPTION
  Clones (or updates) the Lumo repo, creates a virtual environment, installs
  the package, and registers a `lumo` command on your user PATH.

  Run directly from the web:
    iwr -useb https://raw.githubusercontent.com/ARYANKAWALE/lumo-agent/main/scripts/install.ps1 | iex

  Or, from a local checkout:
    powershell -ExecutionPolicy Bypass -File scripts\install.ps1

.NOTES
  Requires Python 3.10+ and git on PATH. No admin rights needed —
  everything installs under your user profile.

  Override with environment variables:
    LUMO_REPO_URL     git URL to clone (default: ARYANKAWALE/lumo-agent)
    LUMO_BRANCH       branch to install (default: main)
    LUMO_INSTALL_DIR  where to clone (default: %LOCALAPPDATA%\lumo-agent)
    LUMO_BIN_DIR      where to place the `lumo` shim (default: %LOCALAPPDATA%\Programs\lumo\bin)
    PYTHON            explicit python executable to use
#>

[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

function Write-Step  { param([string]$m) Write-Host "==> $m" -ForegroundColor Green }
function Write-Info  { param([string]$m) Write-Host "    $m" -ForegroundColor DarkGray }
function Write-Warn2 { param([string]$m) Write-Host "!!  $m" -ForegroundColor Yellow }
function Fail        { param([string]$m) Write-Host "error: $m" -ForegroundColor Red; exit 1 }

# --- Configuration ----------------------------------------------------------

$RepoUrl    = if ($env:LUMO_REPO_URL)    { $env:LUMO_REPO_URL }    else { 'https://github.com/ARYANKAWALE/lumo-agent.git' }
$Branch     = if ($env:LUMO_BRANCH)      { $env:LUMO_BRANCH }      else { 'main' }
$InstallDir = if ($env:LUMO_INSTALL_DIR) { $env:LUMO_INSTALL_DIR } else { Join-Path $env:LOCALAPPDATA 'lumo-agent' }
$BinDir     = if ($env:LUMO_BIN_DIR)     { $env:LUMO_BIN_DIR }     else { Join-Path $env:LOCALAPPDATA 'Programs\lumo\bin' }

# --- Helpers ----------------------------------------------------------------

function Test-Command {
  param([string]$Name)
  return [bool](Get-Command $Name -ErrorAction SilentlyContinue)
}

function Test-PythonOk {
  # Returns $true if the given python invocation is >= 3.10
  param([string[]]$Exe)
  try {
    $code = 'import sys; sys.exit(0 if sys.version_info >= (3,10) else 1)'
    & $Exe[0] @($Exe[1..($Exe.Count-1)]) '-c' $code 2>$null
    return ($LASTEXITCODE -eq 0)
  } catch {
    return $false
  }
}

function Resolve-Python {
  # Explicit override wins.
  if ($env:PYTHON) {
    $exe = @($env:PYTHON)
    if (Test-PythonOk $exe) { return $exe }
    Fail "PYTHON=$($env:PYTHON) is not Python 3.10 or newer"
  }

  # Prefer the py launcher with a pinned version, then bare interpreters.
  $candidates = @()
  if (Test-Command 'py') {
    foreach ($v in '3.14','3.13','3.12','3.11','3.10') {
      $candidates += ,@('py', "-$v")
    }
    $candidates += ,@('py', '-3')
  }
  foreach ($name in 'python','python3') {
    if (Test-Command $name) { $candidates += ,@($name) }
  }

  foreach ($c in $candidates) {
    if (Test-PythonOk $c) { return $c }
  }

  Fail "Lumo requires Python 3.10 or newer. Install it from https://www.python.org/downloads/ (check 'Add python.exe to PATH')."
}

# --- Preflight --------------------------------------------------------------

Write-Step "Checking prerequisites"

if (-not (Test-Command 'git')) {
  Fail "git is required but was not found. Install it from https://git-scm.com/download/win"
}

$Python = Resolve-Python
$pyVersion = (& $Python[0] @($Python[1..($Python.Count-1)]) '--version') 2>&1
Write-Info "python: $($Python -join ' ')  ($pyVersion)"
Write-Info "git:    $(git --version)"

# --- Clone or update --------------------------------------------------------

if (Test-Path (Join-Path $InstallDir '.git')) {
  Write-Step "Updating existing checkout"
  Write-Info $InstallDir
  git -C $InstallDir fetch origin $Branch
  git -C $InstallDir checkout $Branch
  git -C $InstallDir pull --ff-only origin $Branch
} elseif (Test-Path $InstallDir) {
  Fail "$InstallDir exists but is not a git checkout. Move it or set LUMO_INSTALL_DIR to another path."
} else {
  Write-Step "Cloning $RepoUrl"
  Write-Info "-> $InstallDir"
  $parent = Split-Path -Parent $InstallDir
  if (-not (Test-Path $parent)) { New-Item -ItemType Directory -Force -Path $parent | Out-Null }
  git clone --branch $Branch --depth 1 $RepoUrl $InstallDir
}

Set-Location $InstallDir

# --- Virtual environment ----------------------------------------------------

$VenvDir    = Join-Path $InstallDir '.venv'
$VenvPython = Join-Path $VenvDir 'Scripts\python.exe'

if ((Test-Path $VenvPython) -and -not (Test-PythonOk @($VenvPython))) {
  Write-Warn2 "Recreating .venv (existing one is older than Python 3.10)"
  Remove-Item -Recurse -Force $VenvDir
}

if (-not (Test-Path $VenvDir)) {
  Write-Step "Creating virtual environment"
  & $Python[0] @($Python[1..($Python.Count-1)]) '-m' 'venv' '--upgrade-deps' $VenvDir
}

if (-not (Test-Path $VenvPython)) {
  Fail "virtual environment python not found at $VenvPython"
}

Write-Step "Installing Lumo and dependencies"
& $VenvPython -m pip install --upgrade pip setuptools wheel
& $VenvPython -m pip install -e .

# --- Verify -----------------------------------------------------------------

Write-Step "Verifying installation"
$verify = @'
import importlib, sys
required = ("anthropic", "openai", "rich", "textual", "mcp")
missing = [m for m in required if not importlib.util.find_spec(m)]
if missing:
    print("missing packages: " + ", ".join(missing), file=sys.stderr)
    raise SystemExit(1)
'@
& $VenvPython -c $verify
if ($LASTEXITCODE -ne 0) {
  Write-Warn2 "Retrying with requirements.txt"
  & $VenvPython -m pip install -r requirements.txt
  & $VenvPython -c $verify
  if ($LASTEXITCODE -ne 0) { Fail "dependency verification failed" }
}

# --- Register the `lumo` command -------------------------------------------

Write-Step "Registering the 'lumo' command"

$VenvLumo = Join-Path $VenvDir 'Scripts\lumo.exe'
if (-not (Test-Path $VenvLumo)) {
  Fail "lumo.exe was not created in the venv; installation may have failed."
}

if (-not (Test-Path $BinDir)) { New-Item -ItemType Directory -Force -Path $BinDir | Out-Null }

# A .cmd shim keeps `lumo` working in cmd.exe, PowerShell, and Windows Terminal.
$shimCmd = Join-Path $BinDir 'lumo.cmd'
"@echo off`r`n`"$VenvLumo`" %*" | Set-Content -Path $shimCmd -Encoding Ascii

# A .ps1 shim so callers that resolve PowerShell scripts first still work.
$shimPs1 = Join-Path $BinDir 'lumo.ps1'
"& `"$VenvLumo`" @args" | Set-Content -Path $shimPs1 -Encoding UTF8

Write-Info "shim: $shimCmd"

# --- Ensure BinDir is on the user PATH -------------------------------------

$userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
if (-not $userPath) { $userPath = '' }
$onPath = ($userPath -split ';') -contains $BinDir

if (-not $onPath) {
  $newPath = if ($userPath.TrimEnd(';')) { "$($userPath.TrimEnd(';'));$BinDir" } else { $BinDir }
  [Environment]::SetEnvironmentVariable('Path', $newPath, 'User')
  # Make it available in the current session too.
  $env:Path = "$env:Path;$BinDir"
  Write-Info "Added $BinDir to your user PATH."
  $pathChanged = $true
} else {
  Write-Info "$BinDir already on PATH."
  $pathChanged = $false
}

# --- Done -------------------------------------------------------------------

Write-Host ''
Write-Host 'Lumo installed.' -ForegroundColor Green
Write-Host "  command: $shimCmd" -ForegroundColor DarkGray
Write-Host ''
if ($pathChanged) {
  Write-Host 'Open a NEW terminal (or restart Windows Terminal), then run:' -ForegroundColor Cyan
} else {
  Write-Host 'Run from any project folder:' -ForegroundColor Cyan
}
Write-Host '  lumo' -ForegroundColor White
Write-Host ''
Write-Host 'For this session only, you can run it now with:' -ForegroundColor DarkGray
Write-Host "  & '$shimCmd'" -ForegroundColor DarkGray
