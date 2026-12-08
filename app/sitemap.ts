import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [{ url: SITE, lastModified: now, priority: 1 }, { url: `${SITE}/playground`, lastModified: now, priority: 0.8 }];
}
