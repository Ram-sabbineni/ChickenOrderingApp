namespace ChickenHouse.Api.DTOs;

public record OrderItemRequest(int MenuItemId, int Quantity);

public record CreateOrderRequest(
    string CustomerName,
    string CustomerEmail,
    string CustomerPhone,
    string? DeliveryAddress,
    List<OrderItemRequest> Items);

public record OrderItemDto(
    int MenuItemId,
    string ItemName,
    decimal UnitPrice,
    int Quantity,
    decimal LineTotal);

public record OrderDto(
    int Id,
    string CustomerName,
    string CustomerEmail,
    string CustomerPhone,
    string? DeliveryAddress,
    string Status,
    decimal TotalAmount,
    DateTime CreatedAt,
    List<OrderItemDto> Items);
