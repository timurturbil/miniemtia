# ADR-0003: Stokta eşzamanlılık için optimistic locking

**Durum:** Kabul edildi

## Bağlam
Aynı anda iki alıcı son ürünü almak isteyebilir. İkisi de stoğu 1 okursa, ikisi de düşürürse
stok eksiye düşer ya da fazla satış olur.

## Değerlendirilen seçenekler
1. **Pessimistic:** satırı okurken kilitle (`UPDLOCK`). Güvenli ama bekleme ve deadlock riski.
2. **Optimistic:** `RowVersion`; güncellemede satır değişmişse işlemi reddet.
3. Atomik SQL: `UPDATE ... SET Stock = Stock - @q WHERE Stock >= @q`.

## Karar
Optimistic (2). Çakışma nadir; kilit tutmadan çalışır. Domain kuralı (`DecreaseStock`) korunur,
çakışmada `DbUpdateConcurrencyException` → `ConcurrencyException` → **HTTP 409**. Ek güvence olarak
veritabanında `CK_Listings_Stock (Stock >= 0)` check constraint'i var.

## Sonuçlar
- (+) Entegrasyon testi `Son_urune_ayni_anda_iki_siparis_gelirse_sadece_biri_basarili_olur` bunu kanıtlıyor.
- (−) Yoğun çakışmada kullanıcı 409 alır ve tekrar denemesi gerekir.
