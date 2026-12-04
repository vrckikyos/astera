# One-shot setup for working on the Astera homepage on any Windows PC.
# Safe to run again: it skips anything that is already done.
#   1. Installs Git and GitHub CLI if missing (winget)
#   2. Signs in to GitHub if not signed in (browser approval)
#   3. Clones the repo to the Desktop, or updates it if it is already there
#   4. Sets the commit name/email and the local preview config
# The YouTube API key lives in GitHub Secrets, so nothing else needs to be downloaded.
#
# Run (PowerShell):
#   irm https://raw.githubusercontent.com/vrckikyos/astera/main/scripts/setup.ps1 | iex
# or, inside an existing copy:
#   powershell -ExecutionPolicy Bypass -File scripts\setup.ps1

$ErrorActionPreference = "Stop"
$Repo = "vrckikyos/astera"
if (-not $Dest) { $Dest = Join-Path ([Environment]::GetFolderPath("Desktop")) "Astera homepage" }

function Update-PathFromRegistry {
  $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
}
function Install-IfMissing([string]$Command, [string]$WingetId, [string]$Label) {
  Update-PathFromRegistry
  if (Get-Command $Command -ErrorAction SilentlyContinue) { Write-Host "[ok]   $Label already installed"; return }
  Write-Host "[..]   Installing $Label ..."
  winget install --id $WingetId -e --source winget --silent --accept-package-agreements --accept-source-agreements | Out-Null
  Update-PathFromRegistry
  if (-not (Get-Command $Command -ErrorAction SilentlyContinue)) { throw "$Label install failed. Install it manually and run this again." }
  Write-Host "[ok]   $Label installed"
}

Install-IfMissing "git" "Git.Git" "Git"
Install-IfMissing "gh" "GitHub.cli" "GitHub CLI"

# GitHub sign-in
& gh auth status *> $null
if ($LASTEXITCODE -ne 0) {
  Write-Host "[..]   Signing in to GitHub. Approve in the browser that opens."
  & gh auth login --hostname github.com --git-protocol https --web
  if ($LASTEXITCODE -ne 0) { throw "GitHub sign-in did not finish." }
}
& gh auth setup-git | Out-Null
$login = (& gh api user --jq .login)
$uid = (& gh api user --jq .id)
Write-Host "[ok]   Signed in to GitHub as $login"

# Clone or update
if (Test-Path (Join-Path $Dest ".git")) {
  Write-Host "[..]   Updating existing copy at $Dest"
  Push-Location $Dest
  & git checkout -- followers.json 2>$null
  & git pull --rebase
  Pop-Location
} else {
  Write-Host "[..]   Downloading the site to $Dest"
  & gh repo clone $Repo $Dest
  if ($LASTEXITCODE -ne 0) { throw "Could not download $Repo. Is $login the owner or an invited collaborator?" }
}

# Commit identity (GitHub no-reply address, keeps the real email private) and preview config
Push-Location $Dest
& git config user.name $login
& git config user.email "$uid+$login@users.noreply.github.com"
& git config core.quotepath false
$canPush = (& gh api "repos/$Repo" --jq .permissions.push) -eq "true"
New-Item -ItemType Directory -Force ".claude" | Out-Null
$launch = @'
{
  "version": "0.0.1",
  "configurations": [
    {
      "name": "astera",
      "runtimeExecutable": "powershell",
      "runtimeArgs": ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "scripts\\serve.ps1"],
      "port": 5173
    }
  ]
}
'@
[IO.File]::WriteAllText((Join-Path (Get-Location) ".claude\launch.json"), $launch, (New-Object Text.UTF8Encoding $false))
Pop-Location

Write-Host ""
Write-Host "Done. Folder: $Dest"
if ($canPush) { Write-Host "You can edit and publish (push) as $login." }
else { Write-Host "WARNING: $login cannot push to $Repo. Ask the owner to invite this account as a collaborator." }
Write-Host "Open this folder in Claude and ask for changes. Rules are in CLAUDE.md and README.md."
