import { API_BASE, PAGE_SIZE } from "./config.js";

/** Tüm aktif ilanları sayfa sayfa çeker. Hata olursa fırlatır (sessizce yutmaz). */
export async function fetchAllListings() {
  const all = [];
  for (let page = 1; ; page++) {
    const response = await fetch(`${API_BASE}/api/listings?page=${page}&pageSize=${PAGE_SIZE}`);
    if (!response.ok) throw new Error(`İlanlar alınamadı (HTTP ${response.status}).`);

    const { items, totalCount } = await response.json();
    all.push(...items);
    if (items.length === 0 || all.length >= totalCount) return all;
  }
}
