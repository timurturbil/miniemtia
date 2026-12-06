using FluentAssertions;
using MiniEmtia.Application.Abstractions;
using MiniEmtia.Application.Common;
using MiniEmtia.Application.Orders;
using MiniEmtia.Domain.Orders;
using Moq;

namespace MiniEmtia.UnitTests.Application;

public class OrderServiceTests
{
    private readonly Mock<IOrderRepository> _orders = new();
    private readonly Mock<IListingRepository> _listings = new();
    private readonly Mock<IUnitOfWork> _unitOfWork = new();
    private readonly Mock<ICurrentUser> _currentUser = new();
    private readonly OrderService _sut;

    public OrderServiceTests()
    {
        _currentUser.Setup(u => u.GetUserId()).Returns("buyer-1");
        _sut = new OrderService(
            _orders.Object, _listings.Object, _unitOfWork.Object, _currentUser.Object, TimeProvider.System);
    }

    [Fact]
    public async Task Siparis_basariliysa_bir_kez_kaydedilir()
    {
        var listing = TestData.Listing(id: 7, stock: 5);
        _listings.Setup(r => r.GetByIdAsync(7, It.IsAny<CancellationToken>())).ReturnsAsync(listing);

        await _sut.PlaceAsync(new PlaceOrderRequest([new OrderLineRequest(7, 2)]), CancellationToken.None);

        listing.Stock.Should().Be(3);
        _orders.Verify(r => r.Add(It.Is<Order>(o => o.BuyerId == "buyer-1" && o.Status == OrderStatus.Confirmed)), Times.Once);
        _unitOfWork.Verify(u => u.SaveChangesAsync(It.IsAny<CancellationToken>()), Times.Once);
    }

    [Fact]
    public async Task Ilan_yoksa_NotFound_firlatir_ve_hicbir_sey_kaydedilmez()
    {
        _listings.Setup(r => r.GetByIdAsync(It.IsAny<int>(), It.IsAny<CancellationToken>()))
            .ReturnsAsync((MiniEmtia.Domain.Listings.Listing?)null);

        var act = () => _sut.PlaceAsync(new PlaceOrderRequest([new OrderLineRequest(99, 1)]), CancellationToken.None);

        await act.Should().ThrowAsync<NotFoundException>();
        _unitOfWork.Verify(u => u.SaveChangesAsync(It.IsAny<CancellationToken>()), Times.Never);
    }

    [Fact]
    public async Task Baskasinin_siparisi_404_gibi_gorunur()
    {
        var order = new Order("baska-alici", DateTimeOffset.UtcNow);
        _orders.Setup(r => r.GetByIdAsync(1, It.IsAny<CancellationToken>())).ReturnsAsync(order);

        var act = () => _sut.GetAsync(1, CancellationToken.None);

        await act.Should().ThrowAsync<NotFoundException>();
    }
}
