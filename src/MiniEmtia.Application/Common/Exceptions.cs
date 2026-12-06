namespace MiniEmtia.Application.Common;

public sealed class NotFoundException(string message) : Exception(message);

public sealed class ConcurrencyException(string message, Exception inner) : Exception(message, inner);
