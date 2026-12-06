# ADR-0002: Kimlik doğrulama için Keycloak (OIDC)

**Durum:** Kabul edildi

## Bağlam
Satıcı ve alıcı rolleri var; şifre saklamak, oturum yönetmek gibi işleri kendimiz yazmak riskli.

## Değerlendirilen seçenekler
1. ASP.NET Core Identity ile kendi kullanıcı tablolarımız
2. Harici sağlayıcı (Auth0, Google)
3. **Keycloak** (kendi sunucumuzda, açık kaynak)

## Karar
Keycloak. Kullanıcı verisi bizde kalır, standart OIDC/JWT kullanılır, birden çok uygulama (web,
Swagger, ileride mobil) aynı realm'i paylaşır. API sadece token doğrular (`sub` ve `roles` claim'leri).

## Sonuçlar
- (+) Şifre ve oturum yönetimi API'nin sorumluluğunda değil.
- (+) Realm ayarları `deploy/keycloak` içinde kod olarak versiyonlanıyor.
- (−) Ek bir servis işletmek gerekiyor; issuer adresi (localhost vs container adı) dikkat ister.
- Testlerde Keycloak yerine `TestAuthHandler` kullanılır; yetki kuralları yine gerçek çalışır.
