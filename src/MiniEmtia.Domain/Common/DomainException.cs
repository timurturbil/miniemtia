namespace MiniEmtia.Domain.Common;

/// <summary>İş kuralı ihlallerinde fırlatılır; API katmanında 422/400'e çevrilir.</summary>
public sealed class DomainException(string message) : Exception(message);
