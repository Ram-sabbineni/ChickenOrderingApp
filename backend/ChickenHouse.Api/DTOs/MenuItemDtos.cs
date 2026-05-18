namespace ChickenHouse.Api.DTOs;

public record MenuItemDto(
    int Id,
    string Name,
    string Description,
    decimal Price,
    string ImageUrl,
    bool IsAvailable,
    int CategoryId,
    string CategoryName);

public record CreateMenuItemRequest(
    string Name,
    string Description,
    decimal Price,
    string ImageUrl,
    int CategoryId,
    bool IsAvailable = true);

public record UpdateMenuItemRequest(
    string Name,
    string Description,
    decimal Price,
    string ImageUrl,
    int CategoryId,
    bool IsAvailable);
