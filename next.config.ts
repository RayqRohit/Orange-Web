import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    const cacheHeaders = [
      {
        key: "Cache-Control",
        value: "public, max-age=31536000, immutable",
      },
    ];
    return [
      { source: "/fonts/:path*", headers: cacheHeaders },
      { source: "/images/:path*", headers: cacheHeaders },
      { source: "/assets/:path*", headers: cacheHeaders },
      { source: "/videos/:path*", headers: cacheHeaders },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
