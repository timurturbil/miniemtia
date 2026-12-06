using MiniEmtia.Domain.Common;

namespace MiniEmtia.Domain.Orders;

public sealed class OrderItem : Entity
{
    public int ListingId { get; private set; }
    public int Quantity { get; private set; }

    /// <summary>Sipariş anındaki fiyat; ilanın fiyatı sonradan değişse de korunur.</summary>
    public Money UnitPrice { get; private set; } = default!;

    private OrderItem() { } // EF Core

    internal OrderItem(int listingId, int quantity, Money unitPrice)
    {
        if (quantity <= 0)
            throw new DomainException("Miktar sıfırdan büyük olmalı.");

        ListingId = listingId;
        Quantity = quantity;
        UnitPrice = unitPrice;
    }

    public Money LineTotal() => UnitPrice.Multiply(Quantity);
}
