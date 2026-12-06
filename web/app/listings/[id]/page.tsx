import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OrderForm } from "@/components/order-form";
import { serverGet } from "@/lib/server-api";
import { formatMoney } from "@/lib/utils";
import type { Listing } from "@/lib/types";

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = await serverGet<Listing>(`/listings/${Number(id)}`);
  if (!listing) notFound();

  return (
    <div className="space-y-4">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900">
        <ArrowLeft className="size-4" /> İlanlar
      </Link>

      <div className="grid gap-4 md:grid-cols-[1fr_320px]">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{listing.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-slate-500">Birim fiyat</dt>
                <dd className="text-lg font-semibold text-brand">
                  {formatMoney(listing.unitPrice, listing.currency)} / {listing.unit}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Stok</dt>
                <dd className="text-lg font-semibold">
                  {listing.stock} {listing.unit}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sipariş ver</CardTitle>
          </CardHeader>
          <CardContent>
            <OrderForm listing={listing} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
