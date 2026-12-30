import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Off until the Cloudflare adapter supports them (docs/decisions/0007-no-cache-components-yet.md).
  cacheComponents: false,
  partialPrefetching: false,
  reactCompiler: true,
  // Images are prepared at build time (AVIF/WebP in several widths), so no paid optimizer.
  images: { unoptimized: true },
  // Security headers for every response. A Content-Security-Policy comes later,
  // once the third-party pieces (Turnstile, analytics) are in place.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
        ],
      },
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

// Gives `next dev` access to Cloudflare bindings (env, KV, R2…) through getCloudflareContext().
initOpenNextCloudflareForDev();
