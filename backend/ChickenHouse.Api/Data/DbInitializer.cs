using ChickenHouse.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ChickenHouse.Api.Data;

public static class DbInitializer
{
    public static async Task SeedAsync(ApplicationDbContext context)
    {
        if (await context.Users.AnyAsync())
        {
            return;
        }

        context.Users.Add(new User
        {
            Username = "admin",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
            Role = "Admin",
            Email = "admin@chickenhouse.com"
        });

        var categories = new[]
        {
            new Category { Name = "Sandwiches", Description = "Crispy chicken sandwiches", SortOrder = 1 },
            new Category { Name = "Nuggets & Tenders", Description = "Bite-sized favorites", SortOrder = 2 },
            new Category { Name = "Sides", Description = "Perfect pairings", SortOrder = 3 },
            new Category { Name = "Drinks", Description = "Refreshing beverages", SortOrder = 4 },
        };

        context.Categories.AddRange(categories);
        await context.SaveChangesAsync();

        var menuItems = new[]
        {
            new MenuItem
            {
                Name = "Classic Chicken Sandwich",
                Description = "Crispy hand-breaded chicken breast with pickles and mayo on a toasted bun.",
                Price = 7.99m,
                ImageUrl = MenuImageCatalog.ByItemName["Classic Chicken Sandwich"],
                CategoryId = categories[0].Id,
            },
            new MenuItem
            {
                Name = "Spicy Deluxe Sandwich",
                Description = "Spicy crispy chicken with pepper jack, lettuce, and spicy sauce.",
                Price = 8.49m,
                ImageUrl = MenuImageCatalog.ByItemName["Spicy Deluxe Sandwich"],
                CategoryId = categories[0].Id,
            },
            new MenuItem
            {
                Name = "8-Piece Nuggets",
                Description = "Golden bite-sized chicken nuggets served with your choice of dipping sauce.",
                Price = 5.99m,
                ImageUrl = MenuImageCatalog.ByItemName["8-Piece Nuggets"],
                CategoryId = categories[1].Id,
            },
            new MenuItem
            {
                Name = "3-Piece Tenders",
                Description = "Seasoned chicken tenders with honey mustard on the side.",
                Price = 6.49m,
                ImageUrl = MenuImageCatalog.ByItemName["3-Piece Tenders"],
                CategoryId = categories[1].Id,
            },
            new MenuItem
            {
                Name = "Waffle Fries",
                Description = "Crispy seasoned waffle-cut fries.",
                Price = 3.49m,
                ImageUrl = MenuImageCatalog.ByItemName["Waffle Fries"],
                CategoryId = categories[2].Id,
            },
            new MenuItem
            {
                Name = "Coleslaw",
                Description = "Creamy classic coleslaw.",
                Price = 2.49m,
                ImageUrl = MenuImageCatalog.ByItemName["Coleslaw"],
                CategoryId = categories[2].Id,
            },
            new MenuItem
            {
                Name = "Lemonade",
                Description = "Fresh-squeezed style lemonade over ice.",
                Price = 2.99m,
                ImageUrl = MenuImageCatalog.ByItemName["Lemonade"],
                CategoryId = categories[3].Id,
            },
            new MenuItem
            {
                Name = "Iced Tea",
                Description = "Sweet or unsweetened southern-style iced tea.",
                Price = 2.49m,
                ImageUrl = MenuImageCatalog.ByItemName["Iced Tea"],
                CategoryId = categories[3].Id,
            },
        };

        context.MenuItems.AddRange(menuItems);
        await context.SaveChangesAsync();
    }

    /// <summary>Updates image URLs for existing items (fixes broken Unsplash links).</summary>
    public static async Task SyncMenuImageUrlsAsync(ApplicationDbContext context)
    {
        var items = await context.MenuItems.ToListAsync();
        var updated = false;

        foreach (var item in items)
        {
            if (MenuImageCatalog.ByItemName.TryGetValue(item.Name, out var url)
                && item.ImageUrl != url)
            {
                item.ImageUrl = url;
                updated = true;
            }
            else if (string.IsNullOrWhiteSpace(item.ImageUrl))
            {
                item.ImageUrl = MenuImageCatalog.DefaultImage;
                updated = true;
            }
        }

        if (updated)
        {
            await context.SaveChangesAsync();
        }
    }
}
