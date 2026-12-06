# Test stratejisi

| Seviye | Araç | Neyi doğrular | Nerede | Süre |
|---|---|---|---|---|
| Birim | xUnit, FluentAssertions, Moq | Domain kuralları (stok, sipariş, para) ve servis akışı | `tests/MiniEmtia.UnitTests` | ms |
| Entegrasyon | WebApplicationFactory, Testcontainers (SQL Server) | HTTP → controller → servis → EF Core → gerçek DB; yetki; eşzamanlılık | `tests/MiniEmtia.IntegrationTests` | ~1 dk |
| E2E / regresyon | Playwright (Chromium) | Gerçek tarayıcıda Keycloak girişi, ilan açma, sipariş, stok düşmesi | `e2e/` | ~1 dk |

## İlkeler
- **Kural Domain'deyse test de oradadır.** Stok kuralı için HTTP testi değil, `ListingTests` yazılır.
- **Entegrasyon testleri gerçek veritabanıyla çalışır** (in-memory değil): check constraint, `RowVersion`
  ve SQL çevirisi ancak gerçek SQL Server'da doğrulanır.
- **Testler birbirinden bağımsızdır:** her test kendi kullanıcı ve ilanını oluşturur (benzersiz id).
- **E2E az ama kritik:** sadece "para kazandıran" ana akış ve yetki görünürlüğü.
- **Her hata bir teste dönüşür:** düzeltilen bir hata önce kırmızı bir testle yeniden üretilir.

## Çalıştırma
```bash
dotnet test                              # birim + entegrasyon (Docker açık olmalı)
dotnet test tests/MiniEmtia.UnitTests    # sadece birim
cd e2e && npm test                       # E2E (sistem ayakta olmalı)
```

CI (`.github/workflows/ci.yml`) her push ve PR'da üç seviyeyi de sırasıyla çalıştırır.
