"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "react-oidc-context";
import { Factory, LogIn, LogOut, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { hasRole } from "@/lib/auth";

export function Header() {
  const auth = useAuth();
  const pathname = usePathname();
  const user = auth.user;
  const username = user?.profile.preferred_username ?? "";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-brand text-accent">
            <Factory className="size-4.5" />
          </span>
          <span className="font-semibold tracking-tight text-slate-900">
            Mini<span className="text-brand-light">Emtia</span>
          </span>
          <Badge tone="brand" className="hidden sm:inline-flex">
            B2B
          </Badge>
        </Link>

        <nav className="flex flex-1 items-center gap-1">
          {hasRole(user, "seller") && (
            <Button asChild variant="ghost" size="sm">
              <Link href="/listings/new">
                <Plus /> İlan aç
              </Link>
            </Button>
          )}
        </nav>

        {auth.isLoading ? (
          <div className="h-8 w-24 animate-pulse rounded-lg bg-slate-100" />
        ) : auth.isAuthenticated ? (
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1.5 sm:flex">
              {hasRole(user, "seller") && <Badge tone="brand">satıcı</Badge>}
              {hasRole(user, "buyer") && <Badge tone="success">alıcı</Badge>}
            </div>
            <span
              title={username}
              className="grid size-8 place-items-center rounded-full bg-slate-900 text-xs font-semibold uppercase text-white"
            >
              {username.slice(0, 2)}
            </span>
            <Button variant="outline" size="sm" onClick={() => auth.signoutRedirect()}>
              <LogOut /> Çıkış
            </Button>
          </div>
        ) : (
          <Button size="sm" onClick={() => auth.signinRedirect({ state: { returnTo: pathname } })}>
            <LogIn /> Giriş yap
          </Button>
        )}
      </div>
    </header>
  );
}
