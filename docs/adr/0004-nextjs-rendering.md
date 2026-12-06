# ADR-0004: Next.js'te Server ve Client Component ayrımı

**Durum:** Kabul edildi

## Karar
- **Herkese açık veri** (ilan listesi, ilan detayı) **Server Component**'te, sunucuda çekilir: hızlı ilk açılış, SEO.
- **Kişiye özel veri** (sipariş) ve formlar **Client Component**'te, kullanıcının token'ıyla çekilir.
- Tarayıcı API'ye `/api/...` üzerinden gider (Next rewrite, compose'da Nginx). Tek origin olduğu için CORS gerekmez.
- Token sadece tarayıcıda tutulur (Authorization Code + PKCE, `oidc-client-ts`).

## Sonuçlar
- (−) Kişiye özel sayfalar ilk açılışta "Yükleniyor..." gösterir.
- İleride: token'ı sunucu tarafı oturumda (BFF) tutmak, kişiye özel sayfaları da SSR yapmayı sağlar.
