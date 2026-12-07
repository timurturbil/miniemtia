import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "MiniEmtia", template: "%s · MiniEmtia" },
  description: "Endüstriyel emtia için B2B pazaryeri: .NET 10, Next.js 16 ve Keycloak ile yazılmış portföy projesi.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="flex min-h-screen flex-col">
        <Providers>
          <Header />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
