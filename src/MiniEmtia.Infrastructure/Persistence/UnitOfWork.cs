using Microsoft.EntityFrameworkCore;
using MiniEmtia.Application.Abstractions;
using MiniEmtia.Application.Common;

namespace MiniEmtia.Infrastructure.Persistence;

internal sealed class UnitOfWork(AppDbContext db) : IUnitOfWork
{
    public async Task SaveChangesAsync(CancellationToken cancellationToken)
    {
        try
        {
            await db.SaveChangesAsync(cancellationToken);
        }
        catch (DbUpdateConcurrencyException ex)
        {
            // EF'e özgü hatayı uygulama katmanının anladığı hataya çeviriyoruz.
            throw new ConcurrencyException("Kayıt başka bir işlem tarafından değiştirildi, lütfen tekrar deneyin.", ex);
        }
    }
}
