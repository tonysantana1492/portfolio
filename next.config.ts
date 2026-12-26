import type { NextConfig } from "next";

import path from "node:path";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/api/export/pdf": ["./public/pressjet/pressjet.wasm", "./public/fonts/pressjet/*.ttf"],
  },

  // Experimental features for Next.js 16
  experimental: {
    // Reduce round trips on the first visit while keeping large vendor chunks reusable.
    turbopackChunking: {
      priorityRoutes: [/^\/$/],
      minChunkSize: 380000,
      maxChunkSize: 1140000,
      maxMergeChunkSize: 400000,
    },
    // Better bundle optimization
    optimizePackageImports: ["lucide-react"],
  },

  reactStrictMode: true,
  reactCompiler: true,
  cacheComponents: true,
  transpilePackages: ["next-mdx-remote"],
  allowedDevOrigins: [],
  devIndicators: false,

  turbopack: {
    root: path.join(__dirname, "."),
  },

  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.siduslink.com",
        port: "",
      },
    ],
    qualities: [75, 100],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: "object-src 'none'; base-uri 'self'; frame-ancestors 'self'",
          },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
          {
            key: "Service-Worker-Allowed",
            value: "/",
          },
        ],
      },
      {
        source: "/manifest.webmanifest",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  trailingSlash: false,
  async rewrites() {
    return [
      {
        source: "/blog/:slug.mdx",
        destination: "/blog.mdx/:slug",
      },
      {
        source: "/resume/:slug.mdx",
        destination: "/cv.mdx/:slug",
      },
    ];
  },
};

export default nextConfig;
