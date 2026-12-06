namespace MiniEmtia.Api.Identity;

public sealed class AuthOptions
{
    public const string SectionName = "Auth";

    /// <summary>Keycloak realm adresi; token'daki 'iss' ile birebir aynı olmalı.</summary>
    public required string Authority { get; init; }

    /// <summary>Token'ın bu API için üretildiğini gösteren 'aud' değeri.</summary>
    public required string Audience { get; init; }

    /// <summary>İsteğe bağlı: API container içindeyken anahtarları farklı adresten çekmek için.</summary>
    public string? MetadataAddress { get; init; }

    public required string SwaggerClientId { get; init; }
}
