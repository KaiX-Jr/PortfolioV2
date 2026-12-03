import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }];
}
