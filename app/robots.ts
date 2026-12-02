import type { MetadataRoute } from "next";
import { siteBase } from "@/lib/seo";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const base = await siteBase();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/", "/*/search", "/*/cart", "/*/checkout", "/*/order/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
