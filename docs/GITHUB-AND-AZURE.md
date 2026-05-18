# GitHub & Azure — Next Steps

## Push to GitHub (manual)

`gh` CLI is not required. After this repo is committed locally:

1. Create a new repository on [github.com/new](https://github.com/new) (empty, no README).
2. Run:

```powershell
cd C:\Users\janak\OneDrive\Desktop\ChickenOrderingApp
git remote add origin https://github.com/YOUR_USERNAME/ChickenOrderingApp.git
git branch -M main
git push -u origin main
```

## Azure deployment checklist

| Resource | Purpose |
|----------|---------|
| **Azure SQL Database** | Production database |
| **App Service** (.NET 8) | Host `ChickenHouse.Api` |
| **Static Web Apps** | Host React `frontend` build |

### API connection string (App Service → Configuration)

```
Server=tcp:YOUR_SERVER.database.windows.net,1433;Database=ChickenHouseDb;User ID=YOUR_USER;Password=YOUR_PASSWORD;Encrypt=True;TrustServerCertificate=False;
```

Set also: `Jwt__Key`, `Jwt__Issuer`, `Jwt__Audience`, `Cors__AllowedOrigins__0` = your Static Web App URL.

### Build commands

```powershell
# Frontend
cd frontend
npm run build
# Deploy dist/ to Static Web Apps

# Backend
cd backend\ChickenHouse.Api
dotnet publish -c Release -o ./publish
# Deploy publish/ folder to App Service
```

### Run migrations against Azure SQL

```powershell
cd backend\ChickenHouse.Api
dotnet ef database update --connection "YOUR_AZURE_SQL_CONNECTION_STRING"
```
