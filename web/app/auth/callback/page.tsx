"use client";

import { PageSpinner } from "@/components/spinner";

// Keycloak girişten sonra buraya döner; AuthProvider kodu token'a çevirip
// onSigninCallback ile kullanıcıyı geldiği sayfaya geri gönderir.
export default function AuthCallbackPage() {
  return <PageSpinner label="Giriş yapılıyor..." />;
}
