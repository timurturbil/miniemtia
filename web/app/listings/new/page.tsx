"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "react-oidc-context";
import { Eye, Lock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Hint, Input, Label, Select } from "@/components/ui/input";
import { ErrorAlert } from "@/components/ui/alert";
import { ListingCard } from "@/components/listing-card";
import { Notice } from "@/components/notice";
import { PageSpinner } from "@/components/spinner";
import { api, ApiError } from "@/lib/api";
import { hasRole } from "@/lib/auth";

const UNITS = ["ton", "kg", "adet", "metre", "m²", "litre"];
const CURRENCIES = ["TRY", "USD", "EUR"];
const empty = { title: "", unit: "ton", unitPrice: "", currency: "TRY", stock: "" };

export default function NewListingPage() {
  const auth = useAuth();
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (auth.isLoading) return <PageSpinner />;
  if (!hasRole(auth.user, "seller")) {
    return <Notice icon={Lock} title="İlan açmak için satıcı hesabıyla giriş yapın." />;
  }

  const set = (key: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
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
          title: form.title.trim(),
          unit: form.unit,
          unitPrice: Number(form.unitPrice),
          currency: form.currency,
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
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Yeni ilan</CardTitle>
          <CardDescription>İlan yayınlandığı anda alıcılar sipariş verebilir.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="title">Başlık</Label>
              <Input id="title" required maxLength={200} placeholder="ör. Ø12 nervürlü inşaat demiri" value={form.title} onChange={set("title")} />
              <Hint>Ürünü, ölçüsünü ve kalitesini yazın.</Hint>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="unitPrice">Birim fiyat</Label>
                <Input id="unitPrice" type="number" step="0.01" min="0.01" required placeholder="0,00" value={form.unitPrice} onChange={set("unitPrice")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="currency">Para birimi</Label>
                <Select id="currency" value={form.currency} onChange={set("currency")}>
                  {CURRENCIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="unit">Birim</Label>
                <Select id="unit" value={form.unit} onChange={set("unit")}>
                  {UNITS.map((u) => (
                    <option key={u}>{u}</option>
                  ))}
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="stock">Stok</Label>
                <Input id="stock" type="number" min="0" required placeholder="0" value={form.stock} onChange={set("stock")} />
              </div>
            </div>

            <ErrorAlert message={error} />

            <Button type="submit" variant="accent" size="lg" disabled={submitting} className="w-full sm:w-auto">
              <Send /> {submitting ? "Kaydediliyor..." : "İlanı yayınla"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <aside className="space-y-3 lg:sticky lg:top-24">
        <p className="flex items-center gap-2 text-sm font-medium text-slate-500">
          <Eye className="size-4" /> Önizleme
        </p>
        <ListingCard
          title={form.title}
          unit={form.unit}
          unitPrice={Number(form.unitPrice)}
          currency={form.currency}
          stock={Number(form.stock) || 0}
        />
      </aside>
    </div>
  );
}
