using Microsoft.EntityFrameworkCore;
using MiniEmtia.Application.Abstractions;
using MiniEmtia.Application.Common;
using MiniEmtia.Application.Listings;
using MiniEmtia.Domain.Listings;

namespace MiniEmtia.Infrastructure.Persistence.Repositories;

internal sealed class ListingRepository(AppDbContext db) : IListingRepository
{
    public Task<Listing?> GetByIdAsync(int id, CancellationToken cancellationToken) =>
        db.Listings.FirstOrDefaultAsync(l => l.Id == id, cancellationToken);

    public async Task<PagedResult<ListingDto>> ListActiveAsync(int page, int pageSize, CancellationToken cancellationToken)
    {
        var query = db.Listings.AsNoTracking().Where(l => l.IsActive);

        var total = await query.CountAsync(cancellationToken);
        var items = await query
            .OrderByDescending(l => l.Id)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(l => new ListingDto(
                l.Id, l.SellerId, l.Title, l.Unit, l.UnitPrice.Amount, l.UnitPrice.Currency, l.Stock))
            .ToListAsync(cancellationToken);

        return new PagedResult<ListingDto>(items, page, pageSize, total);
    }

    public void Add(Listing listing) => db.Listings.Add(listing);
}
