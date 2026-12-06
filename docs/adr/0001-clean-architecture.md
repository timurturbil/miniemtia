# ADR-0001: Katmanlı yapı (Clean Architecture)

**Durum:** Kabul edildi

## Bağlam
İş kuralları (stok, sipariş) hem API'den hem testlerden kullanılacak; veritabanı ve kimlik
doğrulama gibi altyapı detaylarının bu kuralları kirletmemesi gerekiyor.

## Karar
Dört proje: **Domain** (kurallar, bağımlılıksız) → **Application** (kullanım senaryoları, arayüzler)
→ **Infrastructure** (EF Core, SQL Server) ve **Api** (HTTP, DI, middleware).
Bağımlılıklar hep içe doğru. Application, veritabanını `IListingRepository` gibi arayüzlerle tanır.

## Sonuçlar
- (+) Domain ve Application veritabanı olmadan birim test edilebilir (Moq).
- (+) Altyapı değişikliği (ör. başka veritabanı) sadece Infrastructure'ı etkiler.
- (−) Küçük bir proje için dosya sayısı fazla; her özellik birkaç katmana dokunur.
