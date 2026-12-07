import type { LucideIcon } from "lucide-react";

/** Giriş gerekiyor, yetki yok gibi durumlar için ortalanmış bilgi kutusu. */
export function Notice({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-slate-100 text-slate-500">
        <Icon className="size-6" />
      </span>
      <p className="font-medium">{title}</p>
      {children}
    </div>
  );
}
