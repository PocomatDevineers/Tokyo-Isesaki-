import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
    experimental: {
    agentFeedback: true,
    optimizePackageImports: ["lucide-react"],
    // Put CSS inside the HTML <head> so the browser can draw the page without
    // waiting for a separate CSS download (faster first load on mobile data).
    inlineCss: true,
  },
  cacheComponents: true,
  // The counselling page was merged into Contact; keep old links and search results working.
  async redirects() {
    return [{ source: "/counselling", destination: "/contact", permanent: true }];
  },
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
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
