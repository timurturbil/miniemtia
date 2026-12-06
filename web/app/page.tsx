import Link from "next/link";
import { Package } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { serverGet } from "@/lib/server-api";
import { formatMoney } from "@/lib/utils";
import type { Listing, PagedResult } from "@/lib/types";

const PAGE_SIZE = 12;

// Server Component: veri sunucuda çekilir, tarayıcıya hazır HTML gider.
export default async function HomePage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = Math.max(Number((await searchParams).page) || 1, 1);
  const result = await serverGet<PagedResult<Listing>>(`/listings?page=${page}&pageSize=${PAGE_SIZE}`);
  const listings = result?.items ?? [];
  const totalPages = Math.max(Math.ceil((result?.totalCount ?? 0) / PAGE_SIZE), 1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">İlanlar</h1>
        <p className="text-sm text-slate-600">{result?.totalCount ?? 0} aktif ilan</p>
      </div>

      {listings.length === 0 ? (
        <Card className="p-10 text-center text-slate-500">
          <Package className="mx-auto mb-2 size-8" />
          Henüz ilan yok.
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((l) => (
            <Link key={l.id} href={`/listings/${l.id}`}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardHeader>
                  <CardTitle>{l.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex items-end justify-between">
                  <div>
                    <p className="text-lg font-semibold text-brand">{formatMoney(l.unitPrice, l.currency)}</p>
                    <p className="text-xs text-slate-500">/ {l.unit}</p>
                  </div>
                  <Badge className={l.stock === 0 ? "bg-red-50 text-red-700" : ""}>
                    {l.stock === 0 ? "Tükendi" : `${l.stock} ${l.unit} stok`}
                  </Badge>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <Button asChild variant="outline" size="sm" className={page <= 1 ? "pointer-events-none opacity-50" : ""}>
            <Link href={`/?page=${page - 1}`}>Önceki</Link>
          </Button>
          <span className="text-sm text-slate-600">
            {page} / {totalPages}
          </span>
          <Button asChild variant="outline" size="sm" className={page >= totalPages ? "pointer-events-none opacity-50" : ""}>
            <Link href={`/?page=${page + 1}`}>Sonraki</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
