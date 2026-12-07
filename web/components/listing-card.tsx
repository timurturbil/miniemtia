import Link from "next/link";
import { ArrowRight, Boxes } from "lucide-react";
import { Card } from "@/components/ui/card";
import { StockBadge } from "@/components/stock-badge";
import { cn, formatMoney } from "@/lib/utils";

type Props = {
  id?: number;
  title: string;
  unit: string;
  unitPrice: number;
  currency: string;
  stock: number;
};

/** Hem listede (link) hem de "yeni ilan" önizlemesinde kullanılır. */
export function ListingCard({ id, title, unit, unitPrice, currency, stock }: Props) {
  const body = (
    <Card className={cn("flex h-full flex-col p-5", id && "transition hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md")}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="grid size-10 place-items-center rounded-lg bg-brand/5 text-brand">
          <Boxes className="size-5" />
        </span>
        <StockBadge stock={stock} unit={unit} />
      </div>

      <h3 className="line-clamp-2 min-h-10 font-semibold leading-snug text-slate-900">{title || "İlan başlığı"}</h3>

      <div className="mt-auto flex items-end justify-between pt-5">
        <div>
          <p className="text-xl font-bold tracking-tight text-brand">
            {Number.isFinite(unitPrice) && unitPrice > 0 ? formatMoney(unitPrice, currency) : "—"}
          </p>
          <p className="text-xs text-slate-500">{unit} başına</p>
        </div>
        {id && (
          <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-400 transition group-hover:text-brand">
            Detay <ArrowRight className="size-4" />
          </span>
        )}
      </div>
    </Card>
  );

  return id ? (
    <Link href={`/listings/${id}`} className="group block h-full">
      {body}
    </Link>
  ) : (
    body
  );
}
