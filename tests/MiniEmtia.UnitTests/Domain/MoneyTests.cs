using FluentAssertions;
using MiniEmtia.Domain.Common;

namespace MiniEmtia.UnitTests.Domain;

public class MoneyTests
{
    [Fact]
    public void Tutar_iki_haneye_yuvarlanir_ve_para_birimi_buyuk_harfe_cevrilir()
    {
        var money = new Money(10.005m, "try");

        money.Amount.Should().Be(10.01m);
        money.Currency.Should().Be("TRY");
    }

    [Fact]
    public void Ayni_deger_ve_para_birimindeki_iki_Money_esittir() =>
        Money.Try(5).Should().Be(Money.Try(5));

    [Fact]
    public void Farkli_para_birimleri_toplanamaz()
    {
        var act = () => Money.Try(10).Add(new Money(10, "USD"));

        act.Should().Throw<DomainException>();
    }

    [Theory]
    [InlineData(-1, "TRY")]
    [InlineData(10, "TL")]
    [InlineData(10, "")]
    public void Gecersiz_deger_reddedilir(decimal amount, string currency)
    {
        var act = () => new Money(amount, currency);

        act.Should().Throw<DomainException>();
    }
}
