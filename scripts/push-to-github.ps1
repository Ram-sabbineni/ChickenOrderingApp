# Creates GitHub repo and pushes — run after installing GitHub CLI
# Install: winget install GitHub.cli
# Then: .\scripts\push-to-github.ps1

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path $PSScriptRoot -Parent
$repoName = "ChickenOrderingApp"

$gh = "gh"
if (Test-Path "C:\Program Files\GitHub CLI\gh.exe") {
    $gh = "C:\Program Files\GitHub CLI\gh.exe"
}

if (-not (Get-Command $gh -ErrorAction SilentlyContinue)) {
    Write-Host "Installing GitHub CLI..." -ForegroundColor Yellow
    winget install -e --id GitHub.cli --accept-package-agreements --accept-source-agreements
    $gh = "C:\Program Files\GitHub CLI\gh.exe"
}

& $gh auth status 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Log in to GitHub (browser will open)..." -ForegroundColor Cyan
    & $gh auth login -h github.com -p https -w
}

Set-Location $repoRoot

$exists = & $gh repo view "$repoName" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Creating public repo $repoName..." -ForegroundColor Cyan
    & $gh repo create $repoName --public --source . --remote origin --push
} else {
    if (-not (git remote get-url origin 2>$null)) {
        $user = (& $gh api user -q .login)
        git remote add origin "https://github.com/$user/$repoName.git"
    }
    git push -u origin main
}

Write-Host "Done! Repo URL:" -ForegroundColor Green
& $gh repo view --web 2>$null
& $gh repo view -q .url
