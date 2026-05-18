# Installs SQL Server Express LocalDB (required for default connection string)
# Run PowerShell as Administrator: .\scripts\install-sql-localdb.ps1

$ErrorActionPreference = "Stop"
$installer = "$env:TEMP\SqlLocalDB.msi"
$url = "https://download.microsoft.com/download/3/8/d/38de7036-2433-4207-8eae-0c8795b48cea/SqlLocalDB.msi"

Write-Host "Downloading SQL Server Express LocalDB..." -ForegroundColor Cyan
Invoke-WebRequest -Uri $url -OutFile $installer -UseBasicParsing

Write-Host "Installing (requires Administrator)..." -ForegroundColor Yellow
Start-Process msiexec.exe -ArgumentList "/i `"$installer`" /qn IACCEPTSQLLOCALDBLICENSETERMS=YES" -Wait -Verb RunAs

Write-Host "Verifying..." -ForegroundColor Cyan
& "${env:ProgramFiles}\Microsoft SQL Server\150\Tools\Binn\SqlLocalDB.exe" info

Write-Host "Done. Run: cd backend\ChickenHouse.Api; dotnet ef database update" -ForegroundColor Green
