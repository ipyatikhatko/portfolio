import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/profile";
export default function sitemap(): MetadataRoute.Sitemap {
  return siteUrl
    ? [
        { url: siteUrl, changeFrequency: "monthly", priority: 1 },
        { url: `${siteUrl}/cv`, changeFrequency: "monthly", priority: 0.9 },
      ]
    : [];
}
