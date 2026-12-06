namespace MiniEmtia.Application.Abstractions;

/// <summary>İsteği yapan kullanıcının kimliği (Keycloak 'sub' claim'i).</summary>
public interface ICurrentUser
{
    string GetUserId();
}
