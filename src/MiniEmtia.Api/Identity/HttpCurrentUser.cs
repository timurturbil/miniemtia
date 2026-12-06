using System.Security.Claims;
using MiniEmtia.Application.Abstractions;

namespace MiniEmtia.Api.Identity;

internal sealed class HttpCurrentUser(IHttpContextAccessor accessor, IHostEnvironment environment) : ICurrentUser
{
    public const string DevUserHeader = "X-User-Id";

    public string GetUserId()
    {
        var context = accessor.HttpContext ?? throw new UnauthorizedAccessException();

        var sub = context.User.FindFirstValue("sub") ?? context.User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!string.IsNullOrEmpty(sub))
            return sub;

        // GEÇİCİ: Keycloak (4. adım) gelene kadar yalnızca Development'ta başlıktan kullanıcı alınır.
        if (environment.IsDevelopment()
            && context.Request.Headers.TryGetValue(DevUserHeader, out var header)
            && !string.IsNullOrWhiteSpace(header))
            return header.ToString();

        throw new UnauthorizedAccessException();
    }
}
