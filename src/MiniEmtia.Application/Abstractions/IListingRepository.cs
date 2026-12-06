using MiniEmtia.Application.Common;
using MiniEmtia.Application.Listings;
using MiniEmtia.Domain.Listings;

namespace MiniEmtia.Application.Abstractions;

public interface IListingRepository
{
    Task<Listing?> GetByIdAsync(int id, CancellationToken cancellationToken);

    /// <summary>Salt-okunur liste; doğrudan DTO'ya projekte edilir (AsNoTracking).</summary>
    Task<PagedResult<ListingDto>> ListActiveAsync(int page, int pageSize, CancellationToken cancellationToken);

    void Add(Listing listing);
}
