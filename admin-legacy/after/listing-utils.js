import { LOW_STOCK_THRESHOLD } from "./config.js";

export function formatMoney(amount, currency) {
  return new Intl.NumberFormat("tr-TR", { style: "currency", currency }).format(amount);
}

/** @returns {"out" | "low" | "ok"} */
export function stockLevel(stock) {
  if (stock === 0) return "out";
  if (stock < LOW_STOCK_THRESHOLD) return "low";
  return "ok";
}

/** Farklı para birimleri birbirine eklenmez: { TRY: 1200, USD: 300 } */
export function totalsByCurrency(listings) {
  return listings.reduce((totals, l) => {
    totals[l.currency] = (totals[l.currency] ?? 0) + l.unitPrice * l.stock;
    return totals;
  }, {});
}

export function matchesQuery(listing, query) {
  return listing.title.toLocaleLowerCase("tr").includes(query.toLocaleLowerCase("tr"));
}
