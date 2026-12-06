using Microsoft.AspNetCore.Diagnostics;
using MiniEmtia.Application.Common;
using MiniEmtia.Domain.Common;

namespace MiniEmtia.Api.ErrorHandling;

/// <summary>Tüm hataları tek yerde RFC 7807 ProblemDetails formatına çevirir.</summary>
internal sealed partial class GlobalExceptionHandler(
    IProblemDetailsService problemDetails,
    ILogger<GlobalExceptionHandler> logger) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
    {
        var (status, title) = exception switch
        {
            DomainException => (StatusCodes.Status422UnprocessableEntity, exception.Message),
            NotFoundException => (StatusCodes.Status404NotFound, exception.Message),
            ConcurrencyException => (StatusCodes.Status409Conflict, exception.Message),
            UnauthorizedAccessException => (StatusCodes.Status401Unauthorized, "Kimlik doğrulaması gerekli."),
            _ => (StatusCodes.Status500InternalServerError, "Beklenmeyen bir hata oluştu."),
        };

        if (status == StatusCodes.Status500InternalServerError)
            LogUnhandled(logger, exception);

        httpContext.Response.StatusCode = status;
        return await problemDetails.TryWriteAsync(new ProblemDetailsContext
        {
            HttpContext = httpContext,
            Exception = exception,
            ProblemDetails = { Status = status, Title = title },
        });
    }

    [LoggerMessage(Level = LogLevel.Error, Message = "İşlenmeyen hata")]
    private static partial void LogUnhandled(ILogger logger, Exception exception);
}
