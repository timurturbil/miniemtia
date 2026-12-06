using MiniEmtia.Application.Abstractions;
using MiniEmtia.Application.Common;
using MiniEmtia.Domain.Common;
using MiniEmtia.Domain.Listings;

namespace MiniEmtia.Application.Listings;

public sealed class ListingService(
    IListingRepository listings,
    IUnitOfWork unitOfWork,
    ICurrentUser currentUser)
{
    private const int MaxPageSize = 100;

    public async Task<int> CreateAsync(CreateListingRequest request, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(request);

        var listing = new Listing(
            currentUser.GetUserId(),
            request.Title,
            request.Unit,
            new Money(request.UnitPrice, request.Currency),
            request.Stock);

        listings.Add(listing);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        return listing.Id;
    }

    public async Task<ListingDto> GetAsync(int id, CancellationToken cancellationToken)
    {
        var listing = await listings.GetByIdAsync(id, cancellationToken)
            ?? throw new NotFoundException($"İlan bulunamadı: {id}");

        return ToDto(listing);
    }

    public Task<PagedResult<ListingDto>> ListAsync(int page, int pageSize, CancellationToken cancellationToken) =>
        listings.ListActiveAsync(
            Math.Max(page, 1),
            Math.Clamp(pageSize, 1, MaxPageSize),
            cancellationToken);

    internal static ListingDto ToDto(Listing l) =>
        new(l.Id, l.SellerId, l.Title, l.Unit, l.UnitPrice.Amount, l.UnitPrice.Currency, l.Stock);
}
