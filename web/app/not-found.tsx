import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <SearchX className="size-12 text-slate-300" />
      <div>
        <h1 className="text-2xl font-semibold">Aradığınız sayfa bulunamadı</h1>
        <p className="text-slate-500">İlan kaldırılmış ya da adres hatalı olabilir.</p>
      </div>
      <Button asChild variant="outline">
        <Link href="/">İlanlara dön</Link>
      </Button>
    </div>
  );
}
