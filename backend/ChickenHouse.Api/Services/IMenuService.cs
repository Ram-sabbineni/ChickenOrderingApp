using ChickenHouse.Api.DTOs;

namespace ChickenHouse.Api.Services;

public interface IMenuService
{
    Task<List<CategoryDto>> GetCategoriesAsync();
    Task<List<MenuItemDto>> GetMenuItemsAsync(int? categoryId = null);
    Task<List<MenuItemDto>> GetAllMenuItemsForAdminAsync();
    Task<MenuItemDto?> GetMenuItemByIdAsync(int id);
    Task<MenuItemDto> CreateMenuItemAsync(CreateMenuItemRequest request);
    Task<MenuItemDto?> UpdateMenuItemAsync(int id, UpdateMenuItemRequest request);
    Task<bool> DeleteMenuItemAsync(int id);
}
