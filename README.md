# MiniEmtia

[![CI](https://github.com/timurturbil/miniemtia/actions/workflows/ci.yml/badge.svg)](https://github.com/timurturbil/miniemtia/actions/workflows/ci.yml)

Küçük bir B2B emtia pazaryeri: satıcı ilan açar, alıcı sipariş verir, stok düşer.
İş kuralları bilerek az; amaç modern bir .NET + React projesinin uçtan uca nasıl kurulduğunu,
test edildiğini ve dağıtıldığını göstermek.

## Teknolojiler
| Katman | Teknoloji |
|---|---|
| Backend | .NET 10, ASP.NET Core Web API, Clean Architecture |
| Veri | EF Core 10, SQL Server 2022, migration'lar |
| Kimlik | Keycloak (OIDC, JWT, roller: `seller`, `buyer`) |
| Frontend | Next.js 16 (App Router), React 19, Tailwind 4, shadcn/ui tarzı bileşenler |
| Legacy | Vue 3 + Bootstrap stok paneli (refaktör örneği, `admin-legacy/`) |
| Test | xUnit, Moq, FluentAssertions, Testcontainers, Playwright |
| Altyapı | Docker Compose, Nginx (reverse proxy), GitHub Actions (CI/CD → GHCR) |

## Proje yapısı
```
src/
  MiniEmtia.Domain          # Entity'ler ve iş kuralları (bağımlılıksız)
  MiniEmtia.Application     # Kullanım senaryoları, arayüzler, DTO'lar
  MiniEmtia.Infrastructure  # EF Core, repository'ler, migration'lar
  MiniEmtia.Api             # Controller'lar, hata yönetimi, JWT, DI
tests/                      # Birim + entegrasyon testleri
web/                        # Next.js arayüzü
admin-legacy/               # Vue + jQuery → Vue refaktörü (önce/sonra)
e2e/                        # Playwright regresyon testleri
deploy/                     # nginx ve keycloak (realm) ayarları
docs/                       # ADR'ler ve test stratejisi
```

## Kaynak kod olmadan kurulum (hazır imajlar)
Sadece Docker gerekir; imajlar GitHub Container Registry'den çekilir, örnek ilanlar otomatik yüklenir.
```bash
curl -O https://raw.githubusercontent.com/timurturbil/miniemtia/main/docker-compose.release.yml
docker compose -f docker-compose.release.yml up -d
```
→ http://localhost:3000 · İmajlar: `miniemtia-api`, `miniemtia-web`, `miniemtia-keycloak` (realm dahil), `miniemtia-nginx` (stok paneli dahil)

## Hızlı başlangıç (kaynak koddan, tüm sistem Docker'da)
```bash
docker compose up -d --build
```
- Uygulama: http://localhost:3000 (Nginx → web, `/api`, `/admin`)
- Swagger: http://localhost:5080/swagger
- Keycloak: http://localhost:8081 (admin / admin)

Test kullanıcıları (şifre = kullanıcı adı): `satici1` (satıcı), `alici1`, `alici2` (alıcı), `tuccar1` (ikisi de).

## Lokal geliştirme
Tek komut (db + Keycloak Docker'da, API ve web hot reload ile):
```bash
./dev.sh
```
Örnek veri (TÜM ilan ve siparişleri silip 13 ilan ekler):
```bash
./seed.sh
```
Ya da adım adım:
```bash
docker compose up -d db keycloak
dotnet tool restore
dotnet ef database update -p src/MiniEmtia.Infrastructure -s src/MiniEmtia.Api
dotnet run --project src/MiniEmtia.Api          # http://localhost:5080/swagger
cd web && npm install && npm run dev            # http://localhost:3000
```

## Testler
Ayrıntılar: [docs/test-strategy.md](docs/test-strategy.md)
```bash
dotnet test                  # birim + entegrasyon (Docker gerekli)
cd e2e && npm install && npx playwright install chromium && npm test
```

## API
| Metot | Yol | Yetki | Açıklama |
|---|---|---|---|
| GET | `/api/listings?page=&pageSize=` | herkes | Aktif ilanlar (sayfalı) |
| GET | `/api/listings/{id}` | herkes | İlan detayı |
| POST | `/api/listings` | `seller` | İlan aç |
| POST | `/api/orders` | `buyer` | Sipariş ver (stok düşer) |
| GET | `/api/orders/{id}` | `buyer` (sahibi) | Sipariş detayı |

Hatalar RFC 7807 ProblemDetails: 400 doğrulama, 401/403 yetki, 404 bulunamadı, **409 eşzamanlılık çakışması**, 422 iş kuralı ihlali.

## Mimari kararlar
- [ADR-0001 Clean Architecture](docs/adr/0001-clean-architecture.md)
- [ADR-0002 Keycloak](docs/adr/0002-keycloak.md)
- [ADR-0003 Optimistic concurrency](docs/adr/0003-optimistic-concurrency.md)
- [ADR-0004 Next.js render stratejisi](docs/adr/0004-nextjs-rendering.md)
