using FluentAssertions;
using MiniEmtia.Domain.Common;
using MiniEmtia.Domain.Orders;

namespace MiniEmtia.UnitTests.Domain;

public class OrderTests
{
    private static Order NewOrder(string buyerId = "buyer-1") => new(buyerId, DateTimeOffset.UtcNow);

    [Fact]
    public void Kalem_eklenince_stok_duser_ve_toplam_hesaplanir()
    {
        var order = NewOrder();
        var demir = TestData.Listing(id: 1, price: 100m, stock: 10);
        var celik = TestData.Listing(id: 2, price: 50m, stock: 10);

        order.AddItem(demir, 2);
        order.AddItem(celik, 3);

        order.CalculateTotal().Should().Be(Money.Try(350m));
        demir.Stock.Should().Be(8);
        celik.Stock.Should().Be(7);
    }

    [Fact]
    public void Kalem_fiyati_siparis_anindaki_fiyattir()
    {
        var order = NewOrder();
        var listing = TestData.Listing(price: 100m);
        order.AddItem(listing, 1);

        listing.ChangePrice(Money.Try(999m));

        order.Items.Single().UnitPrice.Should().Be(Money.Try(100m));
    }

    [Fact]
    public void Satici_kendi_ilanindan_siparis_veremez()
    {
        var order = NewOrder(buyerId: "seller-1");

        var act = () => order.AddItem(TestData.Listing(sellerId: "seller-1"), 1);

        act.Should().Throw<DomainException>().WithMessage("*kendi ilanından*");
    }

    [Fact]
    public void Ayni_ilan_iki_kez_eklenemez()
    {
        var order = NewOrder();
        var listing = TestData.Listing();
        order.AddItem(listing, 1);

        var act = () => order.AddItem(listing, 1);

        act.Should().Throw<DomainException>();
    }

    [Fact]
    public void Farkli_para_birimindeki_ilanlar_ayni_sipariste_olamaz()
    {
        var order = NewOrder();
        order.AddItem(TestData.Listing(id: 1, currency: "TRY"), 1);

        var act = () => order.AddItem(TestData.Listing(id: 2, currency: "USD"), 1);

        act.Should().Throw<DomainException>();
    }

    [Fact]
    public void Bos_siparis_onaylanamaz()
    {
        var act = () => NewOrder().Confirm();

        act.Should().Throw<DomainException>();
    }

    [Fact]
    public void Onaylanan_siparise_kalem_eklenemez()
    {
        var order = NewOrder();
        order.AddItem(TestData.Listing(id: 1), 1);
        order.Confirm();

        var act = () => order.AddItem(TestData.Listing(id: 2), 1);

        act.Should().Throw<DomainException>();
        order.Status.Should().Be(OrderStatus.Confirmed);
    }
}
