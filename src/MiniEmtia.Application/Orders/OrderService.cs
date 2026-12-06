using MiniEmtia.Application.Abstractions;
using MiniEmtia.Application.Common;
using MiniEmtia.Domain.Orders;

namespace MiniEmtia.Application.Orders;

public sealed class OrderService(
    IOrderRepository orders,
    IListingRepository listings,
    IUnitOfWork unitOfWork,
    ICurrentUser currentUser,
    TimeProvider timeProvider)
{
    public async Task<int> PlaceAsync(PlaceOrderRequest request, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(request);

        var order = new Order(currentUser.GetUserId(), timeProvider.GetUtcNow());

        foreach (var line in request.Lines)
        {
            var listing = await listings.GetByIdAsync(line.ListingId, cancellationToken)
                ?? throw new NotFoundException($"İlan bulunamadı: {line.ListingId}");

            // Kurallar Domain'de: kendi ilanı, stok, para birimi, tekrar eden kalem.
            order.AddItem(listing, line.Quantity);
        }

        order.Confirm();
        orders.Add(order);

        // Stok düşüşü ve sipariş tek SaveChanges = tek transaction.
        // Aynı anda başka biri stoğu değiştirdiyse RowVersion sayesinde ConcurrencyException (409).
        await unitOfWork.SaveChangesAsync(cancellationToken);
        return order.Id;
    }

    public async Task<OrderDto> GetAsync(int id, CancellationToken cancellationToken)
    {
        var order = await orders.GetByIdAsync(id, cancellationToken);

        // Başkasının siparişini 403 yerine 404 ile gizliyoruz: varlığı da sızmasın.
        if (order is null || order.BuyerId != currentUser.GetUserId())
            throw new NotFoundException($"Sipariş bulunamadı: {id}");

        var total = order.CalculateTotal();
        return new OrderDto(
            order.Id,
            order.BuyerId,
            order.CreatedAt,
            order.Status.ToString(),
            total.Amount,
            total.Currency,
            order.Items
                .Select(i => new OrderLineDto(i.ListingId, i.Quantity, i.UnitPrice.Amount, i.LineTotal().Amount))
                .ToList());
    }
}
