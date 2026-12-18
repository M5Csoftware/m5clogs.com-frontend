import type { NextConfig } from "next";

const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

if (!apiUrl) {
  throw new Error("NEXT_PUBLIC_API_URL is required");
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  env: {
    NEXT_PUBLIC_API_URL: apiUrl,
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
