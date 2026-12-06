using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MiniEmtia.Api.Identity;
using MiniEmtia.Application.Common;
using MiniEmtia.Application.Listings;

namespace MiniEmtia.Api.Controllers;

[ApiController]
[Route("api/listings")]
public sealed class ListingsController(ListingService listings) : ControllerBase
{
    [HttpGet]
    public Task<PagedResult<ListingDto>> List(
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20,
        CancellationToken cancellationToken = default) =>
        listings.ListAsync(page, pageSize, cancellationToken);

    [HttpGet("{id:int}")]
    [ProducesResponseType<ListingDto>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public Task<ListingDto> Get(int id, CancellationToken cancellationToken) =>
        listings.GetAsync(id, cancellationToken);

    [HttpPost]
    [Authorize(Policy = Policies.Seller)]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    [ProducesResponseType(StatusCodes.Status422UnprocessableEntity)]
    public async Task<IActionResult> Create(CreateListingRequest request, CancellationToken cancellationToken)
    {
        var id = await listings.CreateAsync(request, cancellationToken);
        return CreatedAtAction(nameof(Get), new { id }, new { id });
    }
}
