namespace ChickenHouse.Api.DTOs;

public record CategoryDto(int Id, string Name, string? Description, int SortOrder);
