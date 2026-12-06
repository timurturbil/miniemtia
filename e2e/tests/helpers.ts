import { expect, type Page } from "@playwright/test";

/** Keycloak'ın giriş sayfası üzerinden gerçek kullanıcı gibi giriş yapar. */
export async function login(page: Page, username: string) {
  await page.goto("/");
  await page.getByRole("button", { name: "Giriş yap" }).click();
  await page.locator("#username").fill(username);
  await page.locator("#password").fill(username); // test kullanıcılarında şifre = kullanıcı adı
  await page.locator("#kc-login").click();
  await expect(page.getByRole("button", { name: "Çıkış" })).toBeVisible();
}

export async function logout(page: Page) {
  await page.getByRole("button", { name: "Çıkış" }).click();
  await expect(page.getByRole("button", { name: "Giriş yap" })).toBeVisible();
}
