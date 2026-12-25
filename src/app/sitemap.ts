import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/seo";
import { nav } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href), "/privacy"].map((path) => ({ url: `${siteUrl}${path}` }));
}
