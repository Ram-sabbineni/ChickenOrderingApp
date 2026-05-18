using ChickenHouse.Api.Data;
using Microsoft.EntityFrameworkCore;

namespace ChickenHouse.Api.Extensions;

public static class WebApplicationExtensions
{
    public static async Task MigrateAndSeedDatabaseAsync(this WebApplication app)
    {
        var configuration = app.Configuration;
        var provider = configuration["DatabaseProvider"] ?? "SqlServer";

        using var scope = app.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        var logger = scope.ServiceProvider.GetRequiredService<ILogger<ApplicationDbContext>>();

        try
        {
            if (provider.Equals("Sqlite", StringComparison.OrdinalIgnoreCase))
            {
                logger.LogWarning(
                    "Using SQLite. For SQL Server, install LocalDB (scripts/install-sql-localdb.ps1) " +
                    "and set DatabaseProvider to SqlServer in appsettings.Development.json.");
                logger.LogInformation("Applying SQLite schema (EnsureCreated)...");
                await db.Database.EnsureCreatedAsync();
            }
            else
            {
                logger.LogInformation("Applying SQL Server migrations...");
                await db.Database.MigrateAsync();
            }

            await DbInitializer.SeedAsync(db);
            await DbInitializer.SyncMenuImageUrlsAsync(db);
            logger.LogInformation("Database seed completed.");
        }
        catch (Exception ex)
        {
            logger.LogError(ex,
                "Database setup failed. For SQL Server: install LocalDB, run Docker (docker compose up -d), " +
                "or update ConnectionStrings:DefaultConnection in appsettings.Development.json.");
            throw;
        }
    }

    public static WebApplication UseSwaggerDocumentation(this WebApplication app)
    {
        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI(options =>
            {
                options.SwaggerEndpoint("/swagger/v1/swagger.json", "Chicken House API v1");
                options.RoutePrefix = "swagger";
            });
        }

        return app;
    }
}
