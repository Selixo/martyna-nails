import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/config/site";
import { draftContentIds } from "@/content/drafts";

// Search engines stay out until launch: SITE_INDEXABLE=true only on the production domain.
export default function robots(): MetadataRoute.Robots {
  if (!site.indexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  const drafts = draftContentIds();
  if (drafts.length > 0) {
    throw new Error(`Confirm draft content before launch: ${drafts.join(", ")}`);
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/konto"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
