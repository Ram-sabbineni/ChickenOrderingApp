namespace ChickenHouse.Api.Data;

/// <summary>
/// Menu images served from the React app (frontend/public/images/menu).
/// Paths are relative so the browser loads them from the frontend origin.
/// </summary>
public static class MenuImageCatalog
{
    public static IReadOnlyDictionary<string, string> ByItemName { get; } =
        new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            ["Classic Chicken Sandwich"] = "/images/menu/classic-sandwich.jpg",
            ["Spicy Deluxe Sandwich"] = "/images/menu/spicy-sandwich.jpg",
            ["8-Piece Nuggets"] = "/images/menu/nuggets.jpg",
            ["3-Piece Tenders"] = "/images/menu/tenders.jpg",
            ["Waffle Fries"] = "/images/menu/waffle-fries.jpg",
            ["Coleslaw"] = "/images/menu/coleslaw.jpg",
            ["Lemonade"] = "/images/menu/lemonade.jpg",
            ["Iced Tea"] = "/images/menu/iced-tea.jpg",
        };

    public static string DefaultImage => "/images/menu/classic-sandwich.jpg";
}
