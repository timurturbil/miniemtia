using FluentAssertions;
using MiniEmtia.Domain.Common;

namespace MiniEmtia.UnitTests.Domain;

public class ListingTests
{
    [Fact]
    public void Stok_istenen_miktar_kadar_duser()
    {
        var listing = TestData.Listing(stock: 10);

        listing.DecreaseStock(3);

        listing.Stock.Should().Be(7);
    }

    [Fact]
    public void Stoktan_fazla_miktar_istenirse_hata_verir_ve_stok_degismez()
    {
        var listing = TestData.Listing(stock: 2);

        var act = () => listing.DecreaseStock(3);

        act.Should().Throw<DomainException>().WithMessage("Yetersiz stok.");
        listing.Stock.Should().Be(2);
    }

    [Theory]
    [InlineData(0)]
    [InlineData(-5)]
    public void Sifir_veya_negatif_miktar_reddedilir(int quantity)
    {
        var act = () => TestData.Listing().DecreaseStock(quantity);

        act.Should().Throw<DomainException>();
    }

    [Fact]
    public void Pasif_ilandan_stok_dusulemez()
    {
        var listing = TestData.Listing();
        listing.Deactivate();

        var act = () => listing.DecreaseStock(1);

        act.Should().Throw<DomainException>();
    }

    [Fact]
    public void Negatif_stokla_ilan_olusturulamaz()
    {
        var act = () => TestData.Listing(stock: -1);

        act.Should().Throw<DomainException>();
    }
}
