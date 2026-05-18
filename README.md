# Chicken House — Restaurant Ordering App

A full-stack fast-food style ordering web app built with **React (Vite)**, **ASP.NET Core 8 Web API**, and **SQL Server**, ready to deploy on **Azure**.

## Project structure

```
ChickenOrderingApp/
├── frontend/          # React + Vite (localhost:5173)
├── backend/
│   └── ChickenHouse.Api/   # ASP.NET Core API (localhost:5000)
├── database/
│   └── schema.sql     # Sample SQL Server schema
└── README.md
```

## Features

- Browse menu by category with food cards (image, name, description, price)
- Add/remove items from cart and checkout
- Order confirmation page
- Admin JWT login with menu CRUD (create, update, delete)
- RESTful JSON APIs with Entity Framework Core

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- SQL Server LocalDB (included with Visual Studio) or SQL Server / Azure SQL

## Quick start

### 1. Backend (port 5000)

```bash
cd backend/ChickenHouse.Api
dotnet restore
dotnet run
```

**Local database:** Development uses **SQLite** (`ChickenHouse.db`) so you can run without SQL Server installed. For **SQL Server** (LocalDB or Azure), set in `appsettings.Development.json`:

```json
"DatabaseProvider": "SqlServer",
"ConnectionStrings": {
  "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=ChickenHouseDb;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

On first run, EF Core applies migrations and seeds:

- **Admin:** `admin` / `Admin@123`
- Sample categories and menu items

**Connection string** (`appsettings.json`):

```json
"DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=ChickenHouseDb;Trusted_Connection=True;TrustServerCertificate=True;"
```

For **Azure SQL**, replace with your Azure connection string from the portal.

### 2. Frontend (port 5173)

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

API URL is set in `frontend/.env`:

```
VITE_API_URL=http://localhost:5000
```

## Sample API endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/login` | Admin login → JWT | No |
| GET | `/api/categories` | List categories | No |
| GET | `/api/menuitems` | Menu items (`?categoryId=1`) | No |
| GET | `/api/menuitems/{id}` | Single item | No |
| GET | `/api/menuitems/admin` | All items (incl. unavailable) | Admin |
| POST | `/api/menuitems` | Create item | Admin |
| PUT | `/api/menuitems/{id}` | Update item | Admin |
| DELETE | `/api/menuitems/{id}` | Delete item | Admin |
| POST | `/api/orders` | Place order | No |
| GET | `/api/orders/{id}` | Order confirmation | No |
| GET | `/api/orders` | List all orders | Admin |

### Example: login

```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "Admin@123"
}
```

### Example: place order

```http
POST http://localhost:5000/api/orders
Content-Type: application/json

{
  "customerName": "Jane Doe",
  "customerEmail": "jane@example.com",
  "customerPhone": "555-0100",
  "deliveryAddress": "123 Main St",
  "items": [
    { "menuItemId": 1, "quantity": 2 }
  ]
}
```

## Database tables

| Table | Purpose |
|-------|---------|
| Users | Admin authentication |
| Categories | Menu sections |
| MenuItems | Food products |
| Orders | Customer orders |
| OrderItems | Line items per order |

See [`database/schema.sql`](database/schema.sql) for raw SQL, or use EF migrations:

```bash
cd backend/ChickenHouse.Api
dotnet ef database update
```

## Azure deployment (overview)

1. **Azure SQL Database** — Create server + database; update `ConnectionStrings:DefaultConnection`.
2. **Azure App Service** — Deploy the API (`dotnet publish -c Release`).
3. **Azure Static Web Apps** or App Service — Deploy React build (`npm run build`).
4. Set **CORS** in `Program.cs` to your production frontend URL.
5. Store **JWT key** and connection string in **Azure App Configuration** or Key Vault (not in source control).

## Frontend architecture

```
src/
├── api/           # Axios client + API modules
├── components/    # Navbar, Hero, FoodCard, etc.
├── context/       # CartContext (add/remove/quantity)
├── pages/         # Home, Menu, Cart, Checkout, Admin
└── App.jsx        # React Router routes
```

## Backend architecture

```
ChickenHouse.Api/
├── Controllers/   # REST endpoints
├── Services/      # Business logic
├── Data/          # DbContext + seeding
├── Models/        # EF entities
└── DTOs/          # API request/response shapes
```

## Scripts

| Command | Location | Action |
|---------|----------|--------|
| `npm run dev` | frontend | Dev server :5173 |
| `npm run build` | frontend | Production build |
| `dotnet run` | backend/ChickenHouse.Api | API :5000 |
| `dotnet build` | backend/ChickenHouse.Api | Compile API |

## License

MIT — use freely for learning and projects.
