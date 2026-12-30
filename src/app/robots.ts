import type { MetadataRoute } from "next";

// Search engines stay out until launch: set SITE_INDEXABLE=true in production only.
export default function robots(): MetadataRoute.Robots {
  if (process.env.SITE_INDEXABLE !== "true") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(site ? { sitemap: `${site}/sitemap.xml` } : {}),
  };
}
