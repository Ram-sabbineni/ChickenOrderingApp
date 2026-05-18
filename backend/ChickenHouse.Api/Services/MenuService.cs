using ChickenHouse.Api.Data;
using ChickenHouse.Api.DTOs;
using ChickenHouse.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ChickenHouse.Api.Services;

public class MenuService : IMenuService
{
    private readonly ApplicationDbContext _context;

    public MenuService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<CategoryDto>> GetCategoriesAsync()
    {
        return await _context.Categories
            .OrderBy(c => c.SortOrder)
            .Select(c => new CategoryDto(c.Id, c.Name, c.Description, c.SortOrder))
            .ToListAsync();
    }

    public async Task<List<MenuItemDto>> GetMenuItemsAsync(int? categoryId = null)
    {
        var query = _context.MenuItems
            .Include(m => m.Category)
            .Where(m => m.IsAvailable)
            .AsQueryable();

        if (categoryId.HasValue)
        {
            query = query.Where(m => m.CategoryId == categoryId.Value);
        }

        return await query
            .OrderBy(m => m.Category.SortOrder)
            .ThenBy(m => m.Name)
            .Select(m => new MenuItemDto(
                m.Id, m.Name, m.Description, m.Price, m.ImageUrl,
                m.IsAvailable, m.CategoryId, m.Category.Name))
            .ToListAsync();
    }

    public async Task<List<MenuItemDto>> GetAllMenuItemsForAdminAsync()
    {
        return await _context.MenuItems
            .Include(m => m.Category)
            .OrderBy(m => m.Category.SortOrder)
            .ThenBy(m => m.Name)
            .Select(m => new MenuItemDto(
                m.Id, m.Name, m.Description, m.Price, m.ImageUrl,
                m.IsAvailable, m.CategoryId, m.Category.Name))
            .ToListAsync();
    }

    public async Task<MenuItemDto?> GetMenuItemByIdAsync(int id)
    {
        return await _context.MenuItems
            .Include(m => m.Category)
            .Where(m => m.Id == id)
            .Select(m => new MenuItemDto(
                m.Id, m.Name, m.Description, m.Price, m.ImageUrl,
                m.IsAvailable, m.CategoryId, m.Category.Name))
            .FirstOrDefaultAsync();
    }

    public async Task<MenuItemDto> CreateMenuItemAsync(CreateMenuItemRequest request)
    {
        var categoryExists = await _context.Categories.AnyAsync(c => c.Id == request.CategoryId);
        if (!categoryExists)
        {
            throw new ArgumentException("Category not found.");
        }

        var item = new MenuItem
        {
            Name = request.Name,
            Description = request.Description,
            Price = request.Price,
            ImageUrl = request.ImageUrl,
            CategoryId = request.CategoryId,
            IsAvailable = request.IsAvailable,
        };

        _context.MenuItems.Add(item);
        await _context.SaveChangesAsync();

        await _context.Entry(item).Reference(m => m.Category).LoadAsync();
        return MapToDto(item);
    }

    public async Task<MenuItemDto?> UpdateMenuItemAsync(int id, UpdateMenuItemRequest request)
    {
        var item = await _context.MenuItems.Include(m => m.Category).FirstOrDefaultAsync(m => m.Id == id);
        if (item is null)
        {
            return null;
        }

        item.Name = request.Name;
        item.Description = request.Description;
        item.Price = request.Price;
        item.ImageUrl = request.ImageUrl;
        item.CategoryId = request.CategoryId;
        item.IsAvailable = request.IsAvailable;

        await _context.SaveChangesAsync();
        await _context.Entry(item).Reference(m => m.Category).LoadAsync();
        return MapToDto(item);
    }

    public async Task<bool> DeleteMenuItemAsync(int id)
    {
        var item = await _context.MenuItems.FindAsync(id);
        if (item is null)
        {
            return false;
        }

        _context.MenuItems.Remove(item);
        await _context.SaveChangesAsync();
        return true;
    }

    private static MenuItemDto MapToDto(MenuItem m) =>
        new(m.Id, m.Name, m.Description, m.Price, m.ImageUrl, m.IsAvailable, m.CategoryId, m.Category.Name);
}
