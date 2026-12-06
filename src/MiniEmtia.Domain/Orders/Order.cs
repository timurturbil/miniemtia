using MiniEmtia.Domain.Common;
using MiniEmtia.Domain.Listings;

namespace MiniEmtia.Domain.Orders;

public sealed class Order : Entity
{
    private readonly List<OrderItem> _items = [];

    public string BuyerId { get; private set; } = default!;
    public DateTimeOffset CreatedAt { get; private set; }
    public OrderStatus Status { get; private set; }
    public IReadOnlyCollection<OrderItem> Items => _items.AsReadOnly();

    private Order() { } // EF Core

    public Order(string buyerId, DateTimeOffset createdAt)
    {
        if (string.IsNullOrWhiteSpace(buyerId))
            throw new DomainException("Alıcı zorunlu.");

        BuyerId = buyerId;
        CreatedAt = createdAt;
        Status = OrderStatus.Pending;
    }

    public void AddItem(Listing listing, int quantity)
    {
        ArgumentNullException.ThrowIfNull(listing);
        EnsurePending();

        if (listing.SellerId == BuyerId)
            throw new DomainException("Satıcı kendi ilanından sipariş veremez.");
        if (_items.Any(i => i.ListingId == listing.Id))
            throw new DomainException("Aynı ilan siparişe iki kez eklenemez.");
        if (_items.Count > 0 && _items[0].UnitPrice.Currency != listing.UnitPrice.Currency)
            throw new DomainException("Bir siparişteki tüm kalemler aynı para biriminde olmalı.");

        listing.DecreaseStock(quantity);
        _items.Add(new OrderItem(listing.Id, quantity, listing.UnitPrice));
    }

    public void Confirm()
    {
        EnsurePending();
        if (_items.Count == 0)
            throw new DomainException("Boş sipariş onaylanamaz.");

        Status = OrderStatus.Confirmed;
    }

    public Money CalculateTotal() =>
        _items.Count == 0
            ? Money.Try(0)
            : _items.Select(i => i.LineTotal()).Aggregate((a, b) => a.Add(b));

    private void EnsurePending()
    {
        if (Status != OrderStatus.Pending)
            throw new DomainException("Sadece bekleyen sipariş değiştirilebilir.");
    }
}
