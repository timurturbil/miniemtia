using MiniEmtia.Domain.Common;
using MiniEmtia.Domain.Listings;

namespace MiniEmtia.UnitTests;

internal static class TestData
{
    public static Listing Listing(
        int id = 1, string sellerId = "seller-1", decimal price = 100m, string currency = "TRY", int stock = 10)
    {
        var listing = new Listing(sellerId, "İnşaat demiri", "ton", new Money(price, currency), stock);
        SetId(listing, id);
        return listing;
    }

    /// <summary>Id normalde veritabanı tarafından atanır; birim testte elle veriyoruz.</summary>
    public static void SetId(Entity entity, int id) =>
        typeof(Entity).GetProperty(nameof(Entity.Id))!.SetValue(entity, id);
}
