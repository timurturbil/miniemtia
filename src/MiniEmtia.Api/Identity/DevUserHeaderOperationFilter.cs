using Microsoft.OpenApi.Models;
using Swashbuckle.AspNetCore.SwaggerGen;

namespace MiniEmtia.Api.Identity;

/// <summary>GEÇİCİ: Swagger'da X-User-Id alanı gösterir. Keycloak gelince kaldırılacak.</summary>
internal sealed class DevUserHeaderOperationFilter : IOperationFilter
{
    public void Apply(OpenApiOperation operation, OperationFilterContext context)
    {
        operation.Parameters ??= [];
        operation.Parameters.Add(new OpenApiParameter
        {
            Name = HttpCurrentUser.DevUserHeader,
            In = ParameterLocation.Header,
            Required = false,
            Description = "Geliştirme: kullanıcı kimliği (ör. satici-1, alici-1)",
            Schema = new OpenApiSchema { Type = "string" },
        });
    }
}
