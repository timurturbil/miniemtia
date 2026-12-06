using System.Globalization;
using MiniEmtia.Api.ErrorHandling;
using MiniEmtia.Api.Identity;
using MiniEmtia.Application;
using MiniEmtia.Application.Abstractions;
using MiniEmtia.Infrastructure;

// Sayı/tarih biçimi makinenin diline (ör. Türkçe: virgül) göre değişmesin.
CultureInfo.DefaultThreadCurrentCulture = CultureInfo.InvariantCulture;
CultureInfo.DefaultThreadCurrentUICulture = CultureInfo.InvariantCulture;

var builder = WebApplication.CreateBuilder(args);

var auth = builder.Configuration.GetSection(AuthOptions.SectionName).Get<AuthOptions>()
    ?? throw new InvalidOperationException("Auth ayarları eksik.");

// --- Servis kayıtları (DI) ---
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options => options.AddKeycloakSecurity(auth));
builder.Services.AddHealthChecks();

builder.Services.AddProblemDetails();
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
    policy.WithOrigins(allowedOrigins).AllowAnyHeader().AllowAnyMethod()));

builder.Services.AddKeycloakAuthentication(auth, builder.Environment);
builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<ICurrentUser, HttpCurrentUser>();
builder.Services.AddSingleton(TimeProvider.System);

builder.Services.AddApplication();
builder.Services.AddInfrastructure(
    builder.Configuration.GetConnectionString("Default")
    ?? throw new InvalidOperationException("ConnectionStrings:Default tanımlı değil."));

var app = builder.Build();

// --- Middleware hattı (sıra önemli) ---
app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(options =>
    {
        options.OAuthClientId(auth.SwaggerClientId);
        options.OAuthUsePkce();
        options.OAuthScopes("openid");
    });
}

app.UseCors();             // izinli kaynaklar (ör. legacy admin, 8090)
app.UseAuthentication();   // kim? (token doğrulama)
app.UseAuthorization();    // yetkisi var mı? (rol/policy)

app.MapControllers();
app.MapHealthChecks("/health");

app.Run();

// WebApplicationFactory<Program> için entegrasyon testlerinden erişim
public partial class Program;
