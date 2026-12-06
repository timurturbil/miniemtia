using System.ComponentModel.DataAnnotations;

namespace MiniEmtia.Application.Orders;

public sealed record PlaceOrderRequest(
    [Required, MinLength(1), MaxLength(20)] IReadOnlyList<OrderLineRequest> Lines);

public sealed record OrderLineRequest(
    [Range(1, int.MaxValue)] int ListingId,
    [Range(1, 1_000_000)] int Quantity);

public sealed record OrderDto(
    int Id,
    string BuyerId,
    DateTimeOffset CreatedAt,
    string Status,
    decimal Total,
    string Currency,
    IReadOnlyList<OrderLineDto> Lines);

public sealed record OrderLineDto(int ListingId, int Quantity, decimal UnitPrice, decimal LineTotal);
