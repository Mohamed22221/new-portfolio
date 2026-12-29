import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components also makes Partial Prerendering (PPR) the default for every route.
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Browsers without AVIF get WebP.
    formats: ["image/avif", "image/webp"],
    // 90 keeps the small hero portrait sharp.
    qualities: [75, 90],
  },
  // Files in public are served without caching by default. The CSS textures come straight from there.
  headers: async () => [
    {
      source: "/images/:path*",
      headers: [
        { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" },
      ],
    },
  ],
  experimental: {
    // Saves first-time visitors the render-blocking CSS request. Measured on a throttled phone, LCP
    // dropped by about a quarter. Applies to production builds only.
    inlineCss: true,
  },
};

export default nextConfig;
