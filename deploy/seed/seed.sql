-- Örnek veri: TÜM ilan ve siparişleri siler, 13 ilan ekler. Sadece geliştirme ortamı içindir.
-- Satıcı id'leri deploy/keycloak/miniemtia-realm.json'daki satici1 ve tuccar1 kullanıcılarıdır.
SET NOCOUNT ON;
SET XACT_ABORT ON;
BEGIN TRANSACTION;

DELETE FROM OrderItems;
DELETE FROM Orders;
DELETE FROM Listings;

-- Id'ler 1'den başlasın (tablo daha önce hiç kullanılmadıysa reseed gerekmez)
IF (SELECT last_value FROM sys.identity_columns WHERE object_id = OBJECT_ID('OrderItems')) IS NOT NULL DBCC CHECKIDENT ('OrderItems', RESEED, 0) WITH NO_INFOMSGS;
IF (SELECT last_value FROM sys.identity_columns WHERE object_id = OBJECT_ID('Orders')) IS NOT NULL DBCC CHECKIDENT ('Orders', RESEED, 0) WITH NO_INFOMSGS;
IF (SELECT last_value FROM sys.identity_columns WHERE object_id = OBJECT_ID('Listings')) IS NOT NULL DBCC CHECKIDENT ('Listings', RESEED, 0) WITH NO_INFOMSGS;

INSERT INTO Listings (SellerId, Title, Unit, UnitPrice, Currency, Stock, IsActive) VALUES
  (N'5e11e000-0000-4000-8000-000000000001', N'Ø12 nervürlü inşaat demiri B420C', N'ton', 24850, N'TRY', 120, 1),
  (N'7cca7000-0000-4000-8000-000000000001', N'Ø16 nervürlü inşaat demiri B500C', N'ton', 25300, N'TRY', 85, 1),
  (N'5e11e000-0000-4000-8000-000000000001', N'HRP sıcak haddelenmiş sac 3 mm', N'ton', 27900, N'TRY', 40, 1),
  (N'7cca7000-0000-4000-8000-000000000001', N'DKP soğuk haddelenmiş sac 1,5 mm', N'ton', 31200, N'TRY', 3, 1),
  (N'5e11e000-0000-4000-8000-000000000001', N'Galvanizli sac 0,8 mm', N'ton', 34500, N'TRY', 18, 1),
  (N'5e11e000-0000-4000-8000-000000000001', N'HEA 200 profil (12 m)', N'ton', 29750, N'TRY', 0, 1),
  (N'7cca7000-0000-4000-8000-000000000001', N'NPU 120 profil', N'ton', 28400, N'TRY', 22, 1),
  (N'5e11e000-0000-4000-8000-000000000001', N'Kutu profil 40x40x2 mm (6 m)', N'adet', 385, N'TRY', 1500, 1),
  (N'7cca7000-0000-4000-8000-000000000001', N'Alüminyum levha 5754 H22 2 mm', N'kg', 6.85, N'USD', 9000, 1),
  (N'5e11e000-0000-4000-8000-000000000001', N'Alüminyum ekstrüzyon profil 6063', N'kg', 5.4, N'USD', 4, 1),
  (N'7cca7000-0000-4000-8000-000000000001', N'Paslanmaz sac 304 2B 1 mm', N'kg', 3.95, N'EUR', 2500, 1),
  (N'5e11e000-0000-4000-8000-000000000001', N'Çelik hasır Q188 (2,15 x 5 m)', N'adet', 1240, N'TRY', 640, 1),
  (N'7cca7000-0000-4000-8000-000000000001', N'Bakır katot %99,99', N'ton', 9850, N'USD', 12, 1);

COMMIT;
SELECT COUNT(*) AS Ilan FROM Listings;
GO
