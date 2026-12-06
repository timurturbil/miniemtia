using Microsoft.Extensions.DependencyInjection;
using MiniEmtia.Application.Listings;
using MiniEmtia.Application.Orders;

namespace MiniEmtia.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<ListingService>();
        services.AddScoped<OrderService>();
        return services;
    }
}
