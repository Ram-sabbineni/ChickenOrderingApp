using ChickenHouse.Api.Extensions;

var builder = WebApplication.CreateBuilder(args);

// Docker SQL: dotnet run --launch-profile DockerSql (after docker compose up -d)
if (builder.Configuration.GetValue<bool>("UseDockerSql"))
{
    builder.Configuration.AddJsonFile("appsettings.Development.Docker.json", optional: false, reloadOnChange: true);
}

// Temporary dev fallback when LocalDB is not installed yet
if (builder.Configuration.GetValue<bool>("UseSqliteDev"))
{
    builder.Configuration.AddJsonFile("appsettings.Development.Sqlite.json", optional: false, reloadOnChange: true);
}

builder.Services.AddApplicationServices(builder.Configuration);

var app = builder.Build();

await app.MigrateAndSeedDatabaseAsync();

app.UseSwaggerDocumentation();
app.UseCors("Frontend");

if (!app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();
}

app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();
