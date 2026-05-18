namespace ChickenHouse.Api.Data;

/// <summary>Reliable image URLs for seeded menu items (Unsplash, crop + format).</summary>
public static class MenuImageCatalog
{
    private static string U(string photoId) =>
        $"https://images.unsplash.com/photo-{photoId}?auto=format&fit=crop&w=600&h=400&q=80";

    public static IReadOnlyDictionary<string, string> ByItemName { get; } =
        new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            ["Classic Chicken Sandwich"] = U("1606755962773-d324e166a853"),
            ["Spicy Deluxe Sandwich"] = U("1626082927389-6cd097cdc6ec"),
            ["8-Piece Nuggets"] = U("1562967914-608f82629710"),
            ["3-Piece Tenders"] = U("1598103442097-9bb4bf083233"),
            ["Waffle Fries"] = U("1573080496219-b080a1b0733a"),
            ["Coleslaw"] = U("1623428187425-9a77c0cc2d12"),
            ["Lemonade"] = U("1621263764928-df1444c5e859"),
            ["Iced Tea"] = U("1556671253-1996a2e2c1c8"),
        };

    public static string DefaultImage =>
        U("1626082927389-6cd097cdc6ec");
}
