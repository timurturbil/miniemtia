using System.ComponentModel.DataAnnotations;

namespace MiniEmtia.Application.Listings;

public sealed record CreateListingRequest(
    [Required, StringLength(200)] string Title,
    [Required, StringLength(20)] string Unit,
    [Range(typeof(decimal), "0.01", "1000000000", ParseLimitsInInvariantCulture = true, ConvertValueInInvariantCulture = true)] decimal UnitPrice,
    [Required, StringLength(3, MinimumLength = 3)] string Currency,
    [Range(0, 1_000_000)] int Stock);

public sealed record ListingDto(
    int Id,
    string SellerId,
    string Title,
    string Unit,
    decimal UnitPrice,
    string Currency,
    int Stock);
