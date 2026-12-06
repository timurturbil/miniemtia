using MiniEmtia.Domain.Common;

namespace MiniEmtia.Domain.Listings;

public sealed class Listing : Entity
{
    public string SellerId { get; private set; } = default!;
    public string Title { get; private set; } = default!;
    public string Unit { get; private set; } = default!;
    public Money UnitPrice { get; private set; } = default!;
    public int Stock { get; private set; }
    public bool IsActive { get; private set; }

    /// <summary>Optimistic concurrency: aynı anda iki güncellemede ikincisi hata alır.</summary>
    public byte[] RowVersion { get; private set; } = [];

    private Listing() { } // EF Core

    public Listing(string sellerId, string title, string unit, Money unitPrice, int stock)
    {
        if (string.IsNullOrWhiteSpace(sellerId))
            throw new DomainException("Satıcı zorunlu.");
        if (string.IsNullOrWhiteSpace(title))
            throw new DomainException("Başlık zorunlu.");
        if (string.IsNullOrWhiteSpace(unit))
            throw new DomainException("Birim zorunlu.");
        if (stock < 0)
            throw new DomainException("Stok negatif olamaz.");

        SellerId = sellerId;
        Title = title.Trim();
        Unit = unit.Trim();
        UnitPrice = unitPrice ?? throw new DomainException("Fiyat zorunlu.");
        Stock = stock;
        IsActive = true;
    }

    public void DecreaseStock(int quantity)
    {
        if (quantity <= 0)
            throw new DomainException("Miktar sıfırdan büyük olmalı.");
        if (!IsActive)
            throw new DomainException("Pasif ilandan sipariş verilemez.");
        if (quantity > Stock)
            throw new DomainException("Yetersiz stok.");

        Stock -= quantity;
    }

    public void ChangePrice(Money newPrice) =>
        UnitPrice = newPrice ?? throw new DomainException("Fiyat zorunlu.");

    public void Deactivate() => IsActive = false;
}
