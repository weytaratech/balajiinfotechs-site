import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BUSINESS.siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BUSINESS.siteUrl}/credits`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
