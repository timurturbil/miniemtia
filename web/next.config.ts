import type { NextConfig } from "next";

const apiUrl = process.env.API_URL ?? "http://localhost:5080";

const nextConfig: NextConfig = {
  output: "standalone",
  // Tarayıcı /api/... çağırır, Next bunu .NET API'ye iletir: CORS gerekmez.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${apiUrl}/api/:path*` }];
  },
};

export default nextConfig;
