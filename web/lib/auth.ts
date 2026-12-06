import { InMemoryWebStorage, WebStorageStateStore, type User } from "oidc-client-ts";
import type { AuthProviderProps } from "react-oidc-context";

const isBrowser = typeof window !== "undefined";
const appUrl = process.env.NEXT_PUBLIC_APP_URL!;

export const oidcConfig: AuthProviderProps = {
  authority: process.env.NEXT_PUBLIC_KEYCLOAK_AUTHORITY!,
  client_id: process.env.NEXT_PUBLIC_KEYCLOAK_CLIENT_ID!,
  redirect_uri: `${appUrl}/auth/callback`,
  post_logout_redirect_uri: appUrl,
  scope: "openid profile email",
  // Sunucuda (SSR) tarayıcı depolaması yok; orada bellek içi depo kullanılır.
  userStore: new WebStorageStateStore({ store: isBrowser ? window.sessionStorage : new InMemoryWebStorage() }),
  stateStore: new WebStorageStateStore({ store: isBrowser ? window.localStorage : new InMemoryWebStorage() }),
  onSigninCallback: (user) => {
    const returnTo = (user?.state as { returnTo?: string } | undefined)?.returnTo ?? "/";
    window.location.replace(returnTo);
  },
};

export type Role = "seller" | "buyer";

export function hasRole(user: User | null | undefined, role: Role) {
  const roles = (user?.profile as { roles?: string[] } | undefined)?.roles ?? [];
  return roles.includes(role);
}
