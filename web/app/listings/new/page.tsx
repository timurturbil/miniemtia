"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "react-oidc-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { ErrorAlert } from "@/components/ui/alert";
import { api, ApiError } from "@/lib/api";
import { hasRole } from "@/lib/auth";

const empty = { title: "", unit: "ton", unitPrice: "", currency: "TRY", stock: "" };

export default function NewListingPage() {
  const auth = useAuth();
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (auth.isLoading) return null;
  if (!hasRole(auth.user, "seller")) {
    return <p className="text-slate-600">İlan açmak için satıcı hesabıyla giriş yapın.</p>;
  }

  const set = (key: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [key]: e.target.value });

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const { id } = await api<{ id: number }>("/listings", {
        method: "POST",
        token: auth.user?.access_token,
        body: {
          title: form.title,
          unit: form.unit,
          unitPrice: Number(form.unitPrice),
          currency: form.currency.toUpperCase(),
          stock: Number(form.stock),
        },
      });
      router.push(`/listings/${id}`);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "İlan oluşturulamadı.");
      setSubmitting(false);
    }
  }

  return (
    <Card className="mx-auto max-w-lg">
      <CardHeader>
        <CardTitle className="text-xl">Yeni ilan</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="title">Başlık</Label>
            <Input id="title" required maxLength={200} value={form.title} onChange={set("title")} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label htmlFor="unitPrice">Birim fiyat</Label>
              <Input id="unitPrice" type="number" step="0.01" min="0.01" required value={form.unitPrice} onChange={set("unitPrice")} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="currency">Para birimi</Label>
              <Input id="currency" required minLength={3} maxLength={3} value={form.currency} onChange={set("currency")} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="unit">Birim</Label>
              <Input id="unit" required maxLength={20} value={form.unit} onChange={set("unit")} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="stock">Stok</Label>
              <Input id="stock" type="number" min="0" required value={form.stock} onChange={set("stock")} />
            </div>
          </div>
          <ErrorAlert message={error} />
          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? "Kaydediliyor..." : "İlanı yayınla"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
