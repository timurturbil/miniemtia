using MiniEmtia.Application.Abstractions;

namespace MiniEmtia.Api.Identity;

/// <summary>Kullanıcı kimliğini doğrulanmış JWT'deki 'sub' claim'inden okur.</summary>
internal sealed class HttpCurrentUser(IHttpContextAccessor accessor) : ICurrentUser
{
    public string GetUserId()
    {
        var sub = accessor.HttpContext?.User.FindFirst("sub")?.Value;
        return string.IsNullOrEmpty(sub) ? throw new UnauthorizedAccessException() : sub;
    }
}
