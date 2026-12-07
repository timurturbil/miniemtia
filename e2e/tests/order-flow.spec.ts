import { expect, test } from "@playwright/test";
import { login, logout } from "./helpers";

test("satıcı ilan açar, alıcı sipariş verir, stok düşer", async ({ page }) => {
  const title = `E2E demir ${Date.now()}`;

  // 1) Satıcı ilan açar
  await login(page, "satici1");
  await page.getByRole("link", { name: "İlan aç" }).click();
  await page.getByLabel("Başlık").fill(title);
  await page.getByLabel("Birim fiyat").fill("25000");
  await page.getByLabel("Stok").fill("10");
  await page.getByRole("button", { name: "İlanı yayınla" }).click();
  await expect(page).toHaveURL(/\/listings\/\d+$/);
  const listingUrl = page.url();
  await logout(page);

  // 2) Alıcı sipariş verir
  await login(page, "alici1");
  await page.goto(listingUrl);
  await page.getByLabel(/Miktar/).fill("3");
  await page.getByRole("button", { name: "Sipariş ver" }).click();
  await expect(page.getByText("Sipariş alındı")).toBeVisible();

  // 3) Stok 10'dan 7'ye düşmüş olmalı
  await page.goto(listingUrl);
  await expect(page.getByTestId("stock")).toHaveText("7 ton");
});

test("alıcı 'İlan aç' butonunu görmez", async ({ page }) => {
  await login(page, "alici1");
  await expect(page.getByRole("link", { name: "İlan aç" })).toHaveCount(0);
});

test("giriş yapmayan kullanıcı ilanları görür ama sipariş veremez", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "İlanlar" })).toBeVisible();

  const firstListing = page.locator("a[href^='/listings/']").first();
  if ((await firstListing.count()) === 0) test.skip(true, "Henüz ilan yok");
  await firstListing.click();
  await expect(page.getByText("Sipariş vermek için giriş yapın.")).toBeVisible();
});
