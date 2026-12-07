import Link from "next/link";
import { ChevronLeft, ChevronRight, PackageOpen, ShieldCheck, Timer, Warehouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroActions } from "@/components/hero-actions";
import { ListingCard } from "@/components/listing-card";
import { serverGet } from "@/lib/server-api";
import type { Listing, PagedResult } from "@/lib/types";

const PAGE_SIZE = 12;

const features = [
  { icon: ShieldCheck, text: "Keycloak ile rol bazlı güvenli erişim" },
  { icon: Timer, text: "Eşzamanlı siparişte stok tutarlılığı" },
  { icon: Warehouse, text: "Ton, kg, adet: her birimde ilan" },
];

// Server Component: veri sunucuda çekilir, tarayıcıya hazır HTML gider.
export default async function HomePage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = Math.max(Number((await searchParams).page) || 1, 1);
  const result = await serverGet<PagedResult<Listing>>(`/listings?page=${page}&pageSize=${PAGE_SIZE}`);
  const listings = result?.items ?? [];
  const total = result?.totalCount ?? 0;
  const totalPages = Math.max(Math.ceil(total / PAGE_SIZE), 1);

  return (
    <div className="space-y-12">
      <section className="bg-grid relative overflow-hidden rounded-2xl bg-brand px-6 py-12 text-white sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/25 blur-3xl" />
        <div className="relative max-w-2xl space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
            <span className="size-1.5 rounded-full bg-accent" /> {total} aktif ilan
          </p>
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Demir, çelik ve alüminyumda <span className="text-accent">doğrudan</span> ticaret
          </h1>
          <p className="text-white/70 sm:text-lg">
            Satıcılar ilanını dakikalar içinde açar, alıcılar stoğu canlı görerek sipariş verir.
          </p>
          <HeroActions />
        </div>
        <ul className="relative mt-10 grid gap-3 text-sm text-white/80 sm:grid-cols-3">
          {features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2.5">
              <Icon className="size-4 shrink-0 text-accent" /> {text}
            </li>
          ))}
        </ul>
      </section>

      <section id="ilanlar" className="scroll-mt-24 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">İlanlar</h2>
            <p className="text-sm text-slate-500">En yeni ilanlar önce listelenir.</p>
          </div>
          {totalPages > 1 && (
            <p className="text-sm text-slate-500">
              Sayfa {page} / {totalPages}
            </p>
          )}
        </div>

        {listings.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <PackageOpen className="size-10 text-slate-400" />
            <p className="font-medium">Henüz ilan yok</p>
            <p className="text-sm text-slate-500">İlk ilanı açmak için satıcı hesabıyla giriş yapın.</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((l) => (
              <ListingCard key={l.id} {...l} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="flex items-center justify-center gap-2" aria-label="Sayfalama">
            <Button asChild variant="outline" size="sm" className={page <= 1 ? "pointer-events-none opacity-40" : ""}>
              <Link href={`/?page=${page - 1}#ilanlar`}>
                <ChevronLeft /> Önceki
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm" className={page >= totalPages ? "pointer-events-none opacity-40" : ""}>
              <Link href={`/?page=${page + 1}#ilanlar`}>
                Sonraki <ChevronRight />
              </Link>
            </Button>
          </nav>
        )}
      </section>
    </div>
  );
}
