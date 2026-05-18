using ChickenHouse.Api.Data;
using ChickenHouse.Api.DTOs;
using ChickenHouse.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ChickenHouse.Api.Services;

public class OrderService : IOrderService
{
    private readonly ApplicationDbContext _context;

    public OrderService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<OrderDto> CreateOrderAsync(CreateOrderRequest request)
    {
        if (request.Items.Count == 0)
        {
            throw new ArgumentException("Order must contain at least one item.");
        }

        var menuItemIds = request.Items.Select(i => i.MenuItemId).Distinct().ToList();
        var menuItems = await _context.MenuItems
            .Where(m => menuItemIds.Contains(m.Id) && m.IsAvailable)
            .ToDictionaryAsync(m => m.Id);

        if (menuItems.Count != menuItemIds.Count)
        {
            throw new ArgumentException("One or more menu items are invalid or unavailable.");
        }

        var order = new Order
        {
            CustomerName = request.CustomerName,
            CustomerEmail = request.CustomerEmail,
            CustomerPhone = request.CustomerPhone,
            DeliveryAddress = request.DeliveryAddress,
            Status = "Confirmed",
            CreatedAt = DateTime.UtcNow,
        };

        decimal total = 0;

        foreach (var item in request.Items)
        {
            var menuItem = menuItems[item.MenuItemId];
            var lineTotal = menuItem.Price * item.Quantity;
            total += lineTotal;

            order.OrderItems.Add(new OrderItem
            {
                MenuItemId = menuItem.Id,
                ItemName = menuItem.Name,
                UnitPrice = menuItem.Price,
                Quantity = item.Quantity,
            });
        }

        order.TotalAmount = total;
        _context.Orders.Add(order);
        await _context.SaveChangesAsync();

        return MapToDto(order);
    }

    public async Task<OrderDto?> GetOrderByIdAsync(int id)
    {
        var order = await _context.Orders
            .Include(o => o.OrderItems)
            .FirstOrDefaultAsync(o => o.Id == id);

        return order is null ? null : MapToDto(order);
    }

    public async Task<List<OrderDto>> GetOrdersAsync()
    {
        var orders = await _context.Orders
            .Include(o => o.OrderItems)
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();

        return orders.Select(MapToDto).ToList();
    }

    private static OrderDto MapToDto(Order order) =>
        new(
            order.Id,
            order.CustomerName,
            order.CustomerEmail,
            order.CustomerPhone,
            order.DeliveryAddress,
            order.Status,
            order.TotalAmount,
            order.CreatedAt,
            order.OrderItems.Select(oi => new OrderItemDto(
                oi.MenuItemId,
                oi.ItemName,
                oi.UnitPrice,
                oi.Quantity,
                oi.UnitPrice * oi.Quantity)).ToList());
}
