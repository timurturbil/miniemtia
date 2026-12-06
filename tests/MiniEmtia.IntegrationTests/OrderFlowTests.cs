using System.Net;
using System.Net.Http.Json;
using FluentAssertions;
using MiniEmtia.Application.Listings;
using MiniEmtia.IntegrationTests.Infrastructure;

namespace MiniEmtia.IntegrationTests;

[Collection(ApiCollection.Name)]
public class OrderFlowTests(ApiFactory factory)
{
    private sealed record Created(int Id);

    private static string NewUser(string prefix) => $"{prefix}-{Guid.NewGuid():N}";

    private async Task<int> CreateListingAsync(int stock)
    {
        var seller = factory.CreateClientAs(NewUser("seller"), "seller");
        var response = await seller.PostAsJsonAsync("/api/listings",
            new CreateListingRequest("İnşaat demiri", "ton", 25000m, "TRY", stock));

        response.StatusCode.Should().Be(HttpStatusCode.Created);
        return (await response.Content.ReadFromJsonAsync<Created>())!.Id;
    }

    private static Task<HttpResponseMessage> OrderAsync(HttpClient buyer, int listingId, int quantity) =>
        buyer.PostAsJsonAsync("/api/orders", new { lines = new[] { new { listingId, quantity } } });

    private async Task<int> GetStockAsync(int listingId)
    {
        var listing = await factory.CreateClient().GetFromJsonAsync<ListingDto>($"/api/listings/{listingId}");
        return listing!.Stock;
    }

    [Fact]
    public async Task Alici_siparis_verince_stok_duser()
    {
        var listingId = await CreateListingAsync(stock: 10);
        var buyer = factory.CreateClientAs(NewUser("buyer"), "buyer");

        var response = await OrderAsync(buyer, listingId, 3);

        response.StatusCode.Should().Be(HttpStatusCode.Created);
        (await GetStockAsync(listingId)).Should().Be(7);
    }

    [Fact]
    public async Task Stoktan_fazla_siparis_422_doner_ve_stok_degismez()
    {
        var listingId = await CreateListingAsync(stock: 2);
        var buyer = factory.CreateClientAs(NewUser("buyer"), "buyer");

        var response = await OrderAsync(buyer, listingId, 5);

        response.StatusCode.Should().Be(HttpStatusCode.UnprocessableEntity);
        (await GetStockAsync(listingId)).Should().Be(2);
    }

    [Fact]
    public async Task Son_urune_ayni_anda_iki_siparis_gelirse_sadece_biri_basarili_olur()
    {
        var listingId = await CreateListingAsync(stock: 1);
        var buyerA = factory.CreateClientAs(NewUser("buyer"), "buyer");
        var buyerB = factory.CreateClientAs(NewUser("buyer"), "buyer");

        var responses = await Task.WhenAll(OrderAsync(buyerA, listingId, 1), OrderAsync(buyerB, listingId, 1));
        var statuses = responses.Select(r => r.StatusCode).ToList();

        statuses.Should().ContainSingle(s => s == HttpStatusCode.Created);
        // Diğeri ya RowVersion çakışması (409) ya da sıralı işlendiyse yetersiz stok (422) alır.
        statuses.Should().ContainSingle(s => s == HttpStatusCode.Conflict || s == HttpStatusCode.UnprocessableEntity);
        (await GetStockAsync(listingId)).Should().Be(0);
    }

    [Fact]
    public async Task Baskasinin_siparisi_404_doner()
    {
        var listingId = await CreateListingAsync(stock: 5);
        var owner = factory.CreateClientAs(NewUser("buyer"), "buyer");
        var other = factory.CreateClientAs(NewUser("buyer"), "buyer");

        var created = await (await OrderAsync(owner, listingId, 1)).Content.ReadFromJsonAsync<Created>();
        var response = await other.GetAsync($"/api/orders/{created!.Id}");

        response.StatusCode.Should().Be(HttpStatusCode.NotFound);
    }
}
