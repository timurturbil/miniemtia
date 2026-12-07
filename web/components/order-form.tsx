"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "react-oidc-context";
import { LogIn, Minus, Plus, ShieldAlert, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { ErrorAlert } from "@/components/ui/alert";
import { api, ApiError } from "@/lib/api";
import { hasRole } from "@/lib/auth";
import { formatMoney } from "@/lib/utils";
import type { Listing } from "@/lib/types";

export function OrderForm({ listing }: { listing: Listing }) {
  const auth = useAuth();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (auth.isLoading) return <div className="h-40 animate-pulse rounded-lg bg-slate-100" />;

  if (!auth.isAuthenticated) {
    return (
      <div className="space-y-3 text-center">
        <p className="text-sm text-slate-600">Sipariş vermek için giriş yapın.</p>
        <Button variant="outline" className="w-full" onClick={() => auth.signinRedirect({ state: { returnTo: `/listings/${listing.id}` } })}>
          <LogIn /> Oturum aç
        </Button>
      </div>
    );
  }
  if (!hasRole(auth.user, "buyer")) {
    return (
      <p className="flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
        <ShieldAlert className="mt-0.5 size-4 shrink-0" />
        Sipariş vermek için alıcı hesabı gerekir.
      </p>
    );
  }

  const soldOut = listing.stock === 0;
  const clamp = (n: number) => Math.min(Math.max(Math.trunc(n) || 1, 1), Math.max(listing.stock, 1));

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const { id } = await api<{ id: number }>("/orders", {
        method: "POST",
        token: auth.user?.access_token,
        body: { lines: [{ listingId: listing.id, quantity }] },
      });
      router.push(`/orders/${id}`);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Sipariş verilemedi.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="quantity">Miktar ({listing.unit})</Label>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" size="icon" aria-label="Azalt" disabled={soldOut || quantity <= 1} onClick={() => setQuantity(clamp(quantity - 1))}>
            <Minus />
          </Button>
          <Input
            id="quantity"
            type="number"
            inputMode="numeric"
            min={1}
            max={listing.stock}
            value={quantity}
            disabled={soldOut}
            onChange={(e) => setQuantity(Number(e.target.value))}
            onBlur={() => setQuantity(clamp(quantity))}
            className="text-center font-medium"
          />
          <Button type="button" variant="outline" size="icon" aria-label="Artır" disabled={soldOut || quantity >= listing.stock} onClick={() => setQuantity(clamp(quantity + 1))}>
            <Plus />
          </Button>
        </div>
      </div>

      <div className="flex items-baseline justify-between rounded-lg bg-slate-50 px-4 py-3">
        <span className="text-sm text-slate-500">Tahmini tutar</span>
        <span className="text-lg font-bold tracking-tight">
          {formatMoney(listing.unitPrice * (quantity || 0), listing.currency)}
        </span>
      </div>

      <ErrorAlert message={error} />

      <Button type="submit" variant="accent" size="lg" disabled={submitting || soldOut} className="w-full">
        <ShoppingCart /> {soldOut ? "Stok tükendi" : submitting ? "Gönderiliyor..." : "Sipariş ver"}
      </Button>
    </form>
  );
}
