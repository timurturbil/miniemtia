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

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-brand">
          <Factory className="size-5" />
          MiniEmtia
        </Link>

        <nav className="flex-1">
          {hasRole(user, "seller") && (
            <Button asChild variant="ghost" size="sm">
              <Link href="/listings/new">
                <Plus /> İlan aç
              </Link>
            </Button>
          )}
        </nav>

        {auth.isLoading ? null : auth.isAuthenticated ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">{user?.profile.preferred_username}</span>
            {hasRole(user, "seller") && <Badge>satıcı</Badge>}
            {hasRole(user, "buyer") && <Badge>alıcı</Badge>}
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
