using ChickenHouse.Api.DTOs;
using ChickenHouse.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace ChickenHouse.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    private readonly IMenuService _menuService;

    public CategoriesController(IMenuService menuService)
    {
        _menuService = menuService;
    }

    /// <summary>GET /api/categories — List all menu categories.</summary>
    [HttpGet]
    public async Task<ActionResult<List<CategoryDto>>> GetCategories()
    {
        var categories = await _menuService.GetCategoriesAsync();
        return Ok(categories);
    }
}
