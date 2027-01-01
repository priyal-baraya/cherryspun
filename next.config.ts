import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The badge would cover the running total at the bottom left.
  devIndicators: false,
  // Brands' photo servers do the resizing.
  images: { loader: "custom", loaderFile: "./lib/photo-loader.ts" },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
