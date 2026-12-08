import { NextResponse } from "next/server";
import { env } from "@/lib/env";
import { locales } from "@/config/locales";
import { SITE_LASTMOD } from "@/lib/seo-helpers";

/**
 * Sitemap Index - Points to language-specific sitemaps
 * This improves crawl efficiency for multi-language sites
 *
 * Google recommends using sitemap index for sites with:
 * - Multiple languages
 * - Large number of URLs
 * - Logical grouping of content
 */
export async function GET() {
  const baseUrl = env.NEXT_PUBLIC_SITE_URL;
  const languages = locales;
  const currentDate = SITE_LASTMOD;

  // One sitemap per language only — no combined sitemap here, so no URL is
  // listed in two sitemaps at once.
  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${languages
    .map(
      (lang) => `
  <sitemap>
    <loc>${baseUrl}/api/sitemap/${lang}</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>`
    )
    .join("")}
</sitemapindex>`;

  return new NextResponse(sitemapIndex, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate",
    },
  });
}
