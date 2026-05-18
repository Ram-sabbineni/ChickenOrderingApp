# Backend Setup Guide (SQL Server + EF Core)

## Important: SQL Server must be installed

Your machine currently has **no SQL Server / LocalDB**. The default `appsettings.Development.json` targets LocalDB. Until you install SQL Server, use the **SqliteDev** profile (temporary) or install LocalDB:

```powershell
# Run PowerShell as Administrator
.\scripts\install-sql-localdb.ps1
```

Then apply migrations:

```powershell
cd backend\ChickenHouse.Api
dotnet ef database update
dotnet run
```

## Prerequisites

Choose **one** SQL Server option:

| Option | Install |
|--------|---------|
| **A. LocalDB** (simplest on Windows) | [SQL Server Express LocalDB](https://learn.microsoft.com/en-us/sql/database-engine/configure-windows/sql-server-express-localdb) or Visual Studio installer |
| **B. Docker** | [Docker Desktop](https://www.docker.com/products/docker-desktop/) then `docker compose up -d` |
| **C. Full SQL Server / Azure** | Update connection string in `appsettings.Development.json` |

## Manual commands (step by step)

### 1. Install EF Core CLI (once)

```powershell
dotnet tool install --global dotnet-ef
dotnet tool update --global dotnet-ef
```

### 2. Restore and build

```powershell
cd backend\ChickenHouse.Api
dotnet restore
dotnet build
```

### 3. Apply migrations (creates database + tables)

**LocalDB / default connection:**

```powershell
cd backend\ChickenHouse.Api
dotnet ef database update
```

**Docker SQL Server** (start container first):

```powershell
# From repo root
docker compose up -d

cd backend\ChickenHouse.Api
dotnet ef database update --connection "Server=localhost,1433;Database=ChickenHouseDb;User Id=sa;Password=ChickenHouse@Dev123;TrustServerCertificate=True;"
```

### 4. Run API (port 5000, auto-seed on startup)

**SQL Server (after LocalDB/Docker install):**

```powershell
cd backend\ChickenHouse.Api
dotnet run
```

**Temporary (no SQL Server installed yet):**

```powershell
dotnet run --launch-profile SqliteDev
```

Swagger: **http://localhost:5000/swagger**

Docker profile:

```powershell
dotnet run --launch-profile DockerSql
```

### 5. Run React frontend

```powershell
cd frontend
npm install
npm run dev
```

Frontend: **http://localhost:5173** → API: **http://localhost:5000**

## Verify API

```powershell
Invoke-RestMethod http://localhost:5000/api/categories
Invoke-RestMethod http://localhost:5000/api/menuitems
```

## Admin login (Swagger)

1. Open `POST /api/auth/login`
2. Body: `{ "username": "admin", "password": "Admin@123" }`
3. Copy `token` → **Authorize** → `Bearer {token}`

## Connection strings

**LocalDB** (`appsettings.Development.json`):

```
Server=(localdb)\mssqllocaldb;Database=ChickenHouseDb;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True;
```

**Docker** (`appsettings.Development.Docker.json`):

```
Server=localhost,1433;Database=ChickenHouseDb;User Id=sa;Password=ChickenHouse@Dev123;TrustServerCertificate=True;
```

## Create new migration (after model changes)

```powershell
cd backend\ChickenHouse.Api
dotnet ef migrations add YourMigrationName
dotnet ef database update
```
