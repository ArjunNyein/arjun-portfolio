import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/experience", "/projects", "/projects/manufacturing-dashboard"].map(path => ({ url: `${siteUrl}${path}` }));
}
