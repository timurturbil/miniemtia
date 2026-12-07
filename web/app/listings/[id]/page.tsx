import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Boxes, ChevronRight, Hash, Scale, UserRound } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { OrderForm } from "@/components/order-form";
import { StockBadge } from "@/components/stock-badge";
import { serverGet } from "@/lib/server-api";
import { formatMoney } from "@/lib/utils";
import type { Listing } from "@/lib/types";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const listing = await serverGet<Listing>(`/listings/${Number((await params).id)}`);
  return { title: listing?.title ?? "İlan bulunamadı" };
}

export default async function ListingPage({ params }: Props) {
  const { id } = await params;
  const listing = await serverGet<Listing>(`/listings/${Number(id)}`);
  if (!listing) notFound();

  const details = [
    { icon: Scale, label: "Birim", value: listing.unit },
    { icon: Hash, label: "İlan no", value: `#${listing.id}` },
    { icon: UserRound, label: "Satıcı", value: `${listing.sellerId.slice(0, 8)}…` },
  ];

  return (
    <div className="space-y-6">
      <nav className="flex items-center gap-1 text-sm text-slate-500" aria-label="Konum">
        <Link href="/" className="hover:text-slate-900">
          İlanlar
        </Link>
        <ChevronRight className="size-4" />
        <span className="truncate text-slate-900">{listing.title}</span>
      </nav>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_380px]">
        <Card>
          <CardHeader className="flex-row items-start gap-4 space-y-0 sm:flex">
            <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-brand/5 text-brand">
              <Boxes className="size-7" />
            </span>
            <div className="space-y-2">
              <CardTitle className="text-2xl">{listing.title}</CardTitle>
              <StockBadge stock={listing.stock} unit={listing.unit} />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <dl className="grid gap-4 rounded-xl bg-slate-50 p-5 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-slate-500">Birim fiyat</dt>
                <dd className="text-3xl font-bold tracking-tight text-brand">
                  {formatMoney(listing.unitPrice, listing.currency)}
                </dd>
                <p className="text-xs text-slate-500">{listing.unit} başına, KDV hariç</p>
              </div>
              <div>
                <dt className="text-sm text-slate-500">Mevcut stok</dt>
                <dd className="text-3xl font-bold tracking-tight" data-testid="stock">
                  {listing.stock} {listing.unit}
                </dd>
              </div>
            </dl>

            <ul className="grid gap-3 sm:grid-cols-3">
              {details.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3">
                  <Icon className="size-4 text-slate-400" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">{label}</p>
                    <p className="truncate text-sm font-medium">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="lg:sticky lg:top-24">
          <CardHeader>
            <CardTitle className="text-lg">Sipariş ver</CardTitle>
            <CardDescription>Stok, sipariş anında ayrılır.</CardDescription>
          </CardHeader>
          <CardContent>
            <OrderForm listing={listing} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
