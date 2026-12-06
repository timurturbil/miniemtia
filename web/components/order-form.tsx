"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "react-oidc-context";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { ErrorAlert } from "@/components/ui/alert";
import { api, ApiError } from "@/lib/api";
import { hasRole } from "@/lib/auth";
import type { Listing } from "@/lib/types";

export function OrderForm({ listing }: { listing: Listing }) {
  const auth = useAuth();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!auth.isAuthenticated) {
    return <p className="text-sm text-slate-600">Sipariş vermek için giriş yapın.</p>;
  }
  if (!hasRole(auth.user, "buyer")) {
    return <p className="text-sm text-slate-600">Sipariş vermek için alıcı hesabı gerekir.</p>;
  }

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
    <form onSubmit={submit} className="space-y-3">
      <div className="space-y-1">
        <Label htmlFor="quantity">Miktar ({listing.unit})</Label>
        <Input
          id="quantity"
          type="number"
          min={1}
          max={listing.stock}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
      </div>
      <ErrorAlert message={error} />
      <Button type="submit" disabled={submitting || listing.stock === 0} className="w-full">
        <ShoppingCart /> {submitting ? "Gönderiliyor..." : "Sipariş ver"}
      </Button>
    </form>
  );
}
