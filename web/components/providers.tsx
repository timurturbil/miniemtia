"use client";

import { AuthProvider } from "react-oidc-context";
import { oidcConfig } from "@/lib/auth";

export function Providers({ children }: { children: React.ReactNode }) {
  return <AuthProvider {...oidcConfig}>{children}</AuthProvider>;
}
