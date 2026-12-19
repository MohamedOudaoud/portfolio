import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** Everything may be crawled; pages that must stay out of results say `noindex` themselves. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
