# Chicken House — SQL Server database setup script
# Run from repo root: .\scripts\setup-database.ps1

$ErrorActionPreference = "Stop"
$projectPath = Join-Path $PSScriptRoot "..\backend\ChickenHouse.Api"

Write-Host "=== Chicken House Database Setup ===" -ForegroundColor Cyan

# Ensure EF tools
dotnet tool install --global dotnet-ef 2>$null
dotnet tool update --global dotnet-ef 2>$null

Push-Location $projectPath

Write-Host "`n[1/2] Applying EF Core migrations to SQL Server..." -ForegroundColor Yellow
dotnet ef database update

Write-Host "`n[2/2] Starting API (migrations + seed run on startup)..." -ForegroundColor Yellow
Write-Host "Swagger UI: http://localhost:5000/swagger" -ForegroundColor Green
dotnet run

Pop-Location
