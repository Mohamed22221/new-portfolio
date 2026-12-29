import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components also makes Partial Prerendering (PPR) the default for every route.
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
