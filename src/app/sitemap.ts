import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

const pages = [{ path: "/", priority: 1 }] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: absoluteUrl(page.path),
    changeFrequency: "monthly",
    priority: page.priority,
  }));
}
