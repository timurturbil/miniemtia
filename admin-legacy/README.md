# Legacy admin: refaktör örneği

Proemtia'nın ana sitesindeki gibi Vue + jQuery + Bootstrap ile yazılmış küçük bir **stok paneli**.
`before/` bilerek kötü yazılmış hâli, `after/` refaktör edilmiş hâli. İkisi de aynı işi yapar:
ilanları listeler, başlıkta arama yapar, az stoğu renklendirir, toplam stok değerini gösterir.

## Çalıştırma

```bash
# API çalışıyor olmalı (5080). Bu sayfalar 8090'dan servis edilir; API Development'ta bu kaynağa CORS izni verir.
python3 -m http.server 8090 -d admin-legacy
# http://localhost:8090/before/   ve   http://localhost:8090/after/
```

## Bulunan sorunlar ve çözümleri

| # | Sorun (`before/`) | Tür | Çözüm (`after/`) |
|---|---|---|---|
| 1 | İlan başlığı string birleştirmeyle HTML'e basılıyor. Satıcı başlığa `<img src=x onerror=...>` yazarsa admin'in tarayıcısında kod çalışır. | **Güvenlik (XSS)** | Vue'nun `{{ }}` interpolasyonu çıktıyı otomatik escape eder. |
| 2 | Toplam stok değeri farklı para birimlerini topluyor (100 TRY + 100 USD = 200). | **Hata (bug)** | `totalsByCurrency`: her para birimi ayrı toplanır. |
| 3 | Ajax hatasında hiçbir şey olmuyor; ekran boş kalıyor. | Hata yönetimi | `loading` / `error` durumları; hata kullanıcıya gösterilir. |
| 4 | Sayfalama "100 geldiyse devam et" varsayımına dayanıyor; tam 100 ilan varsa gereksiz istek atıyor. | Mantık hatası | API'nin döndüğü `totalCount` ile karar veriliyor. |
| 5 | jQuery ve Vue aynı sayfada; DOM'u iki farklı kütüphane yönetiyor. | Mimari | Sadece Vue; state → görünüm tek yönlü. |
| 6 | Global değişkenler (`data`, `app`, `API`), iç içe callback'ler. | Okunabilirlik | ES modülleri, `async/await`, Composition API. |
| 7 | Sihirli sayılar (`100`, `5`) ve sabit adres kodun içinde dağınık. | Clean Code | `config.js` içinde isimlendirilmiş sabitler. |
| 8 | Her tuşa basışta tablo baştan silinip yeniden çiziliyor. | Performans | `computed` ile filtre; Vue sadece değişen satırları günceller. |
| 9 | Inline stiller, `==` karşılaştırması, `var`. | Kod kalitesi | CSS sınıfları, `===`, `const`/`let`. |
| 10 | Türkçe aramada `toLowerCase` (`İ` → `i̇`) hatalı eşleşiyor. | Yerelleştirme | `toLocaleLowerCase("tr")`. |

## Nasıl ilerledim

1. **Önce davranışı sabitle:** iki sayfanın aynı veride aynı tabloyu gösterdiğini kontrol ettim (regresyon).
2. **Güvenlik ve hatalar önce:** XSS ve para birimi hatası, görünüşten önce düzeltilmesi gereken şeylerdi.
3. **Sonra yapı:** saf fonksiyonları (`listing-utils.js`) ayırdım; bunlar DOM'a bağlı olmadığı için tek başına test edilebilir.
4. **En son görünüm:** jQuery'yi kaldırıp tüm ekranı Vue şablonuna taşıdım.
