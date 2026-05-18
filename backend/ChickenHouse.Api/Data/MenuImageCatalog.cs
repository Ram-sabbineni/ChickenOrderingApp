namespace ChickenHouse.Api.Data;

/// <summary>Reliable menu image URLs (Pexels CDN).</summary>
public static class MenuImageCatalog
{
    private static string Pexels(int id) =>
        $"https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=600&h=400";

    public static IReadOnlyDictionary<string, string> ByItemName { get; } =
        new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            ["Classic Chicken Sandwich"] = Pexels(2097090),
            ["Spicy Deluxe Sandwich"] = Pexels(4498362),
            ["8-Piece Nuggets"] = Pexels(1624487),
            ["3-Piece Tenders"] = Pexels(248412),
            ["Waffle Fries"] = Pexels(1581384),
            ["Coleslaw"] = Pexels(563953),
            ["Lemonade"] = Pexels(2313686),
            ["Iced Tea"] = Pexels(3031393),
        };

    public static string DefaultImage => Pexels(2097090);
}
