import { CodeXml } from "lucide-react";

const stack = [".NET 10", "EF Core", "SQL Server", "Keycloak", "Next.js 16", "Tailwind"];

export function Footer() {
  const repoUrl = process.env.NEXT_PUBLIC_REPO_URL;

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="font-medium text-slate-700">MiniEmtia</p>
          <p>Portföy projesidir; gerçek ticaret yapılmaz.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {stack.map((item) => (
            <span key={item} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
              {item}
            </span>
          ))}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="ml-1 inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-700"
            >
              <CodeXml className="size-3.5" /> Kaynak kod
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
