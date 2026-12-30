import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Off until the Cloudflare adapter supports them (docs/decisions/0007-no-cache-components-yet.md).
  cacheComponents: false,
  partialPrefetching: false,
  reactCompiler: true,
  // Images are prepared at build time (AVIF/WebP in several widths), so no paid optimizer.
  images: { unoptimized: true },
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
