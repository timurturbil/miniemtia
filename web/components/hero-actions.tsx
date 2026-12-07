"use client";

import Link from "next/link";
import { useAuth } from "react-oidc-context";
import { ArrowDown, PackagePlus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hasRole } from "@/lib/auth";

export function HeroActions() {
  const auth = useAuth();

  return (
    <div className="flex flex-wrap gap-3">
      {!auth.isLoading && !auth.isAuthenticated && (
        <Button variant="accent" size="lg" onClick={() => auth.signinRedirect({ state: { returnTo: "/" } })}>
          <Sparkles /> Hemen başla
        </Button>
      )}
      {hasRole(auth.user, "seller") && (
        <Button asChild variant="accent" size="lg">
          <Link href="/listings/new">
            <PackagePlus /> Yeni ilan oluştur
          </Link>
        </Button>
      )}
      <Button asChild variant="glass" size="lg">
        <a href="#ilanlar">
          <ArrowDown /> İlanlara göz at
        </a>
      </Button>
    </div>
  );
}
