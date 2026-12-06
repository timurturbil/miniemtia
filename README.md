# MiniEmtia

Küçük bir B2B emtia pazaryeri: satıcı ilan açar, alıcı sipariş verir, stok düşer.
Amaç; ASP.NET Core, EF Core, Keycloak, Next.js ve test/CI pratiklerini uçtan uca göstermek.

## Teknolojiler
- **Backend:** .NET 10, ASP.NET Core Web API, Clean Architecture
- **Veri:** EF Core, SQL Server
- **Kimlik:** Keycloak (OIDC / JWT)
- **Frontend:** Next.js, React, Tailwind, shadcn/ui · Legacy admin: Vue + Bootstrap
- **Test:** xUnit, Moq, FluentAssertions, Testcontainers, Playwright, Vitest
- **Altyapı:** Docker Compose, Nginx, GitHub Actions

## Proje yapısı
```
src/
  MiniEmtia.Domain          # Entity'ler, iş kuralları (bağımlılıksız)
  MiniEmtia.Application     # Use case'ler, arayüzler, DTO'lar
  MiniEmtia.Infrastructure  # EF Core, dış servisler
  MiniEmtia.Api             # Controller'lar, middleware, DI kurulumu
tests/
  MiniEmtia.UnitTests
  MiniEmtia.IntegrationTests
web/            # Next.js frontend
admin-legacy/   # Vue + Bootstrap admin (refaktör örneği)
e2e/            # Playwright regresyon testleri
deploy/         # nginx, keycloak yapılandırmaları
docs/adr/       # Mimari karar kayıtları
```

## Çalıştırma
```bash
docker compose up -d db keycloak
dotnet run --project src/MiniEmtia.Api     # http://localhost:5080/swagger
dotnet test
```
