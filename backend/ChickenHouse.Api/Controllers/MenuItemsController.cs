using ChickenHouse.Api.DTOs;
using ChickenHouse.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace ChickenHouse.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MenuItemsController : ControllerBase
{
    private readonly IMenuService _menuService;

    public MenuItemsController(IMenuService menuService)
    {
        _menuService = menuService;
    }

    /// <summary>GET /api/menuitems — Browse available menu items (optional ?categoryId=1).</summary>
    [HttpGet]
    public async Task<ActionResult<List<MenuItemDto>>> GetMenuItems([FromQuery] int? categoryId)
    {
        var items = await _menuService.GetMenuItemsAsync(categoryId);
        return Ok(items);
    }

    /// <summary>GET /api/menuitems/admin — All menu items for admin dashboard.</summary>
    [HttpGet("admin")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<List<MenuItemDto>>> GetAllForAdmin()
    {
        var items = await _menuService.GetAllMenuItemsForAdminAsync();
        return Ok(items);
    }

    /// <summary>GET /api/menuitems/{id}</summary>
    [HttpGet("{id:int}")]
    public async Task<ActionResult<MenuItemDto>> GetMenuItem(int id)
    {
        var item = await _menuService.GetMenuItemByIdAsync(id);
        return item is null ? NotFound() : Ok(item);
    }

    /// <summary>POST /api/menuitems — Create menu item (Admin).</summary>
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<MenuItemDto>> CreateMenuItem([FromBody] CreateMenuItemRequest request)
    {
        try
        {
            var item = await _menuService.CreateMenuItemAsync(request);
            return CreatedAtAction(nameof(GetMenuItem), new { id = item.Id }, item);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    /// <summary>PUT /api/menuitems/{id} — Update menu item (Admin).</summary>
    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<MenuItemDto>> UpdateMenuItem(int id, [FromBody] UpdateMenuItemRequest request)
    {
        var item = await _menuService.UpdateMenuItemAsync(id, request);
        return item is null ? NotFound() : Ok(item);
    }

    /// <summary>DELETE /api/menuitems/{id} — Delete menu item (Admin).</summary>
    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteMenuItem(int id)
    {
        var deleted = await _menuService.DeleteMenuItemAsync(id);
        return deleted ? NoContent() : NotFound();
    }
}
