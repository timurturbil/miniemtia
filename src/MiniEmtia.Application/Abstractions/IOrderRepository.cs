using MiniEmtia.Domain.Orders;

namespace MiniEmtia.Application.Abstractions;

public interface IOrderRepository
{
    Task<Order?> GetByIdAsync(int id, CancellationToken cancellationToken);

    void Add(Order order);
}
