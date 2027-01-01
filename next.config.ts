import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The badge would cover the running total at the bottom left.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
