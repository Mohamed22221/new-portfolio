import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components also makes Partial Prerendering (PPR) the default for every route.
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 90 keeps the small hero portrait sharp.
    qualities: [75, 90],
  },
  experimental: {
    // Saves first-time visitors the render-blocking CSS request. Measured on a throttled phone, LCP
    // dropped by about a quarter. Applies to production builds only.
    inlineCss: true,
  },
};

export default nextConfig;
