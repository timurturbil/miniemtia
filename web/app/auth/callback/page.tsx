"use client";

// Keycloak girişten sonra buraya döner; AuthProvider kodu token'a çevirip
// onSigninCallback ile kullanıcıyı geldiği sayfaya geri gönderir.
export default function AuthCallbackPage() {
  return <p className="text-slate-500">Giriş yapılıyor...</p>;
}
