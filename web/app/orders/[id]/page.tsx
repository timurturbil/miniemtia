"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAuth } from "react-oidc-context";
import { CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ErrorAlert } from "@/components/ui/alert";
import { api, ApiError } from "@/lib/api";
import { formatMoney } from "@/lib/utils";
import type { Order } from "@/lib/types";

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

  if (auth.isLoading) return null;
  if (!auth.isAuthenticated) return <p className="text-slate-600">Siparişi görmek için giriş yapın.</p>;
  if (error) return <ErrorAlert message={error} />;
  if (!order) return <p className="text-slate-500">Yükleniyor...</p>;

  return (
    <Card className="mx-auto max-w-lg">
      <CardHeader>
        <div className="flex items-center gap-2 text-green-700">
          <CheckCircle2 className="size-5" />
          <span className="text-sm font-medium">Sipariş alındı</span>
        </div>
        <CardTitle className="text-xl">Sipariş #{order.id}</CardTitle>
        <p className="text-sm text-slate-500">{new Date(order.createdAt).toLocaleString("tr-TR")}</p>
      </CardHeader>
      <CardContent>
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500">
            <tr>
              <th className="py-1 font-normal">İlan</th>
              <th className="py-1 font-normal">Miktar</th>
              <th className="py-1 text-right font-normal">Tutar</th>
            </tr>
          </thead>
          <tbody>
            {order.lines.map((line) => (
              <tr key={line.listingId} className="border-t border-slate-100">
                <td className="py-2">
                  <Link href={`/listings/${line.listingId}`} className="text-brand hover:underline">
                    #{line.listingId}
                  </Link>
                </td>
                <td className="py-2">
                  {line.quantity} × {formatMoney(line.unitPrice, order.currency)}
                </td>
                <td className="py-2 text-right">{formatMoney(line.lineTotal, order.currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
      <CardFooter className="justify-between">
        <Badge>{order.status}</Badge>
        <span className="text-lg font-semibold">{formatMoney(order.total, order.currency)}</span>
      </CardFooter>
    </Card>
  );
}
