using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using Swashbuckle.AspNetCore.SwaggerGen;

namespace MiniEmtia.Api.Identity;

internal static class AuthenticationSetup
{
    public static IServiceCollection AddKeycloakAuthentication(
        this IServiceCollection services, AuthOptions auth, IHostEnvironment environment)
    {
        services
            .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(options =>
            {
                options.Authority = auth.Authority;
                if (!string.IsNullOrEmpty(auth.MetadataAddress))
                    options.MetadataAddress = auth.MetadataAddress;

                options.RequireHttpsMetadata = !environment.IsDevelopment();

                // Claim adlarını olduğu gibi bırak: "sub", "roles" (Microsoft'un uzun URI adlarına çevirme).
                options.MapInboundClaims = false;

                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidIssuer = auth.Authority,
                    ValidAudience = auth.Audience,
                    NameClaimType = "preferred_username",
                    RoleClaimType = "roles",
                };
            });

        services.AddAuthorizationBuilder()
            .AddPolicy(Policies.Seller, policy => policy.RequireRole(Roles.Seller))
            .AddPolicy(Policies.Buyer, policy => policy.RequireRole(Roles.Buyer));

        return services;
    }

    /// <summary>Swagger'da "Authorize" butonu: Keycloak'a gidip PKCE ile token alır.</summary>
    public static void AddKeycloakSecurity(this SwaggerGenOptions options, AuthOptions auth)
    {
        const string schemeId = "keycloak";

        options.AddSecurityDefinition(schemeId, new OpenApiSecurityScheme
        {
            Type = SecuritySchemeType.OAuth2,
            Flows = new OpenApiOAuthFlows
            {
                AuthorizationCode = new OpenApiOAuthFlow
                {
                    AuthorizationUrl = new Uri($"{auth.Authority}/protocol/openid-connect/auth"),
                    TokenUrl = new Uri($"{auth.Authority}/protocol/openid-connect/token"),
                    Scopes = new Dictionary<string, string> { ["openid"] = "OpenID" },
                },
            },
        });

        options.AddSecurityRequirement(new OpenApiSecurityRequirement
        {
            [new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = schemeId },
            }] = ["openid"],
        });
    }
}
