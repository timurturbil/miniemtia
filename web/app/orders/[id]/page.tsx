"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAuth } from "react-oidc-context";
import { ArrowLeft, CalendarClock, CheckCircle2, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ErrorAlert } from "@/components/ui/alert";
import { Notice } from "@/components/notice";
import { PageSpinner } from "@/components/spinner";
import { api, ApiError } from "@/lib/api";
import { formatMoney } from "@/lib/utils";
import type { Order } from "@/lib/types";

const statusLabel: Record<string, string> = { Confirmed: "Onaylandı", Pending: "Bekliyor" };

// Client Component: sipariş kişiye özel, token tarayıcıda olduğu için burada çekiliyor.
export default function OrderPage() {
  const { id } = useParams<{ id: string }>();
  const auth = useAuth();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!auth.user) return;
    api<Order>(`/orders/${id}`, { token: auth.user.access_token })
      .then(setOrder)
      .catch((e) => setError(e instanceof ApiError ? e.message : "Sipariş yüklenemedi."));
  }, [id, auth.user]);

  if (auth.isLoading) return <PageSpinner />;
  if (!auth.isAuthenticated) {
    return (
      <Notice icon={LogIn} title="Siparişi görmek için giriş yapın.">
        <Button onClick={() => auth.signinRedirect({ state: { returnTo: `/orders/${id}` } })}>Oturum aç</Button>
      </Notice>
    );
  }
  if (error) return <ErrorAlert message={error} className="mx-auto max-w-xl" />;
  if (!order) return <PageSpinner />;

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <Card className="overflow-hidden">
        <div className="flex items-center gap-3 bg-emerald-50 px-6 py-4 text-emerald-800">
          <CheckCircle2 className="size-6" />
          <div>
            <p className="font-semibold">Sipariş alındı</p>
            <p className="text-sm text-emerald-700">Stok sizin için ayrıldı.</p>
          </div>
        </div>
        <CardHeader className="flex-row items-start justify-between space-y-0 sm:flex">
          <div className="space-y-1">
            <CardTitle className="text-xl">Sipariş #{order.id}</CardTitle>
            <p className="flex items-center gap-1.5 text-sm text-slate-500">
              <CalendarClock className="size-4" />
              {new Date(order.createdAt).toLocaleString("tr-TR", { dateStyle: "long", timeStyle: "short" })}
            </p>
          </div>
          <Badge tone="success">{statusLabel[order.status] ?? order.status}</Badge>
        </CardHeader>
        <CardContent>
          <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200">
            {order.lines.map((line) => (
              <li key={line.listingId} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                <div>
                  <Link href={`/listings/${line.listingId}`} className="font-medium text-brand-light hover:underline">
                    İlan #{line.listingId}
                  </Link>
                  <p className="text-slate-500">
                    {line.quantity} × {formatMoney(line.unitPrice, order.currency)}
                  </p>
                </div>
                <span className="font-medium">{formatMoney(line.lineTotal, order.currency)}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="justify-between bg-slate-50">
          <span className="text-sm text-slate-500">Toplam</span>
          <span className="text-2xl font-bold tracking-tight">{formatMoney(order.total, order.currency)}</span>
        </CardFooter>
      </Card>

      <Button asChild variant="ghost">
        <Link href="/">
          <ArrowLeft /> İlanlara dön
        </Link>
      </Button>
    </div>
  );
}
