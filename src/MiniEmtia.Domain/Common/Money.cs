namespace MiniEmtia.Domain.Common;

/// <summary>Değer nesnesi: tutar + para birimi. Değişmez, eşitliği değere göre.</summary>
public sealed record Money
{
    public decimal Amount { get; }
    public string Currency { get; }

    public Money(decimal amount, string currency)
    {
        if (amount < 0)
            throw new DomainException("Tutar negatif olamaz.");
        if (string.IsNullOrWhiteSpace(currency) || currency.Length != 3)
            throw new DomainException("Para birimi 3 harfli ISO kodu olmalı.");

        Amount = decimal.Round(amount, 2, MidpointRounding.AwayFromZero);
        Currency = currency.ToUpperInvariant();
    }

    public static Money Try(decimal amount) => new(amount, "TRY");

    public Money Multiply(int factor) => new(Amount * factor, Currency);

    public Money Add(Money other)
    {
        ArgumentNullException.ThrowIfNull(other);
        if (other.Currency != Currency)
            throw new DomainException("Farklı para birimleri toplanamaz.");
        return new Money(Amount + other.Amount, Currency);
    }
}
