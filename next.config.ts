import type { NextConfig } from "next";

import path from "node:path";

const nextConfig: NextConfig = {
  // External packages for serverless functions in Next.js 16
  serverExternalPackages: ["html-to-docx"],

  // Experimental features for Next.js 16
  experimental: {
    // Use the installed TypeScript compiler API in restricted build environments.
    useTypeScriptCli: false,
    workerThreads: true,
    webpackBuildWorker: false,
    // Better bundle optimization
    optimizePackageImports: ["lucide-react"],
  },

  reactStrictMode: true,
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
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
            value: "public, max-age=0, must-revalidate",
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
