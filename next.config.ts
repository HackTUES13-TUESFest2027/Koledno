import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // STATIC_EXPORT=1 прави чисти статични файлове в out/ за временно хостване без Node
  // (например на r630 зад Cloudflare tunnel). Vercel билдва без него.
  ...(process.env.STATIC_EXPORT === "1" ? { output: "export" as const } : {}),
};

export default nextConfig;
