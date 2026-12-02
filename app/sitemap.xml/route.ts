import { LOCALES } from "@/lib/i18n";
import { getSitemapEntries } from "@/lib/store";
import { siteBase } from "@/lib/seo";

export const dynamic = "force-dynamic";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const base = await siteBase();
  const entries = await getSitemapEntries();

  const paths = [
    "",
    "/catalog",
    "/quote",
    "/blog",
    "/about",
    "/contact",
    "/faq",
    "/shipping",
    "/terms",
    "/privacy",
    ...entries.categories.map((slug) => `/c/${slug}`),
    ...entries.products.map((slug) => `/p/${slug}`),
    ...entries.articles.map((slug) => `/blog/${slug}`),
  ];

  const urls: string[] = [];

  for (const path of paths) {
    for (const locale of LOCALES) {
      const loc = `${base}/${locale}${path}`;
      const alternates = LOCALES.map(
        (item) =>
          `    <xhtml:link rel="alternate" hreflang="${item}" href="${escapeXml(`${base}/${item}${path}`)}" />`,
      ).join("\n");

      urls.push(
        [
          "  <url>",
          `    <loc>${escapeXml(loc)}</loc>`,
          alternates,
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${base}/en${path}`)}" />`,
          "  </url>",
        ].join("\n"),
      );
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    urls.join("\n"),
    "</urlset>",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
