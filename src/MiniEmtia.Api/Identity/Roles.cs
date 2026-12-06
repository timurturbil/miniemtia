namespace MiniEmtia.Api.Identity;

public static class Roles
{
    public const string Seller = "seller";
    public const string Buyer = "buyer";
}

public static class Policies
{
    public const string Seller = "SellerOnly";
    public const string Buyer = "BuyerOnly";
}
