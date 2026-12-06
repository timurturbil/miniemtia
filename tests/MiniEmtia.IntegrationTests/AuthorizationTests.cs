using System.Net;
using System.Net.Http.Json;
using FluentAssertions;
using MiniEmtia.Application.Listings;
using MiniEmtia.IntegrationTests.Infrastructure;

namespace MiniEmtia.IntegrationTests;

[Collection(ApiCollection.Name)]
public class AuthorizationTests(ApiFactory factory)
{
    private static readonly CreateListingRequest Listing = new("Alüminyum levha", "kg", 120m, "TRY", 100);

    [Fact]
    public async Task Giris_yapmadan_ilan_acilamaz_401()
    {
        var response = await factory.CreateClient().PostAsJsonAsync("/api/listings", Listing);

        response.StatusCode.Should().Be(HttpStatusCode.Unauthorized);
    }

    [Fact]
    public async Task Alici_rolu_ilan_acamaz_403()
    {
        var buyer = factory.CreateClientAs("buyer-x", "buyer");

        var response = await buyer.PostAsJsonAsync("/api/listings", Listing);

        response.StatusCode.Should().Be(HttpStatusCode.Forbidden);
    }

    [Fact]
    public async Task Ilan_listesi_herkese_aciktir()
    {
        var response = await factory.CreateClient().GetAsync("/api/listings");

        response.StatusCode.Should().Be(HttpStatusCode.OK);
    }

    [Fact]
    public async Task Gecersiz_istek_400_doner()
    {
        var seller = factory.CreateClientAs("seller-x", "seller");

        var response = await seller.PostAsJsonAsync("/api/listings",
            new CreateListingRequest("", "ton", 0m, "TL", -1));

        response.StatusCode.Should().Be(HttpStatusCode.BadRequest);
    }
}
