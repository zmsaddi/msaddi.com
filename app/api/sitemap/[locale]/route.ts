import { NextResponse } from "next/server";
import { env } from "@/lib/env";
import { locales } from "@/config/locales";
import { BLOG_SLUGS } from "@/config/blog";
import { isArticleAvailable, availableLocales, localesWithBlog } from "@/lib/blog";
import { SITE_LASTMOD } from "@/lib/seo-helpers";

/**
 * Language-specific sitemap generation
 * Generates a sitemap for a single language
 *
 * Benefits:
 * - Faster crawling (Google can parallelize)
 * - Better organization
 * - Easier debugging per language
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params;

  // Validate locale
  if (!locales.includes(locale as any)) {
    return new NextResponse("Invalid locale", { status: 404 });
  }

  const baseUrl = env.NEXT_PUBLIC_SITE_URL;
  const currentDate = SITE_LASTMOD;

  // Main pages
  const mainPages = [
    { path: "", priority: "1.0", changefreq: "daily" },
    { path: "/services", priority: "0.9", changefreq: "weekly" },
    { path: "/about", priority: "0.8", changefreq: "monthly" },
    { path: "/contact", priority: "0.9", changefreq: "monthly" },
    { path: "/privacy", priority: "0.5", changefreq: "yearly" },
    { path: "/terms", priority: "0.5", changefreq: "yearly" },
  ];

  // Service detail pages
  const servicePages = [
    { slug: "laser-cutting", priority: "0.9", changefreq: "weekly" },
    { slug: "cnc-bending", priority: "0.9", changefreq: "weekly" },
    { slug: "flanging-dishing", priority: "0.9", changefreq: "weekly" },
    { slug: "custom-fabrication", priority: "0.9", changefreq: "weekly" },
  ];

  const allLocales = [...locales] as string[];
  const blogLocales = localesWithBlog();
  const localeArticles = BLOG_SLUGS.filter((slug) => isArticleAvailable(locale, slug));

  // Blog index (only where this locale has published articles) + article pages
  // only where the article renders in THIS locale; alternates reflect real coverage.
  const blogPages = localeArticles.length > 0
    ? [
        { path: "/blog", priority: "0.7", changefreq: "weekly", alt: blogLocales },
        ...localeArticles.map((slug) => ({
          path: `/blog/${slug}`,
          priority: "0.7",
          changefreq: "monthly",
          alt: availableLocales(slug),
        })),
      ]
    : [];

  // Generate all page URLs for this locale
  const allPages = [
    ...mainPages.map((p) => ({ ...p, alt: allLocales })),
    ...servicePages.map((s) => ({ path: `/services/${s.slug}`, priority: s.priority, changefreq: s.changefreq, alt: allLocales })),
    ...blogPages,
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">

  <!-- Language: ${locale.toUpperCase()} - ${allPages.length} URLs -->
  ${allPages
    .map(
      (page) => `
  <url>
    <loc>${baseUrl}/${locale}${page.path}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>${page.path === "" ? `
    <image:image>
      <image:loc>${baseUrl}/logo.png</image:loc>
      <image:title>MSADDI.EST Logo</image:title>
      <image:caption>MSADDI.EST - Leading Sheet Metal Fabrication in Syria</image:caption>
    </image:image>` : ""}
    ${page.alt
      .map(
        (altLang) => `
    <xhtml:link
      rel="alternate"
      hreflang="${altLang}"
      href="${baseUrl}/${altLang}${page.path}" />`
      )
      .join("")}
    <xhtml:link
      rel="alternate"
      hreflang="x-default"
      href="${baseUrl}/${page.alt.includes("en") ? "en" : page.alt[0]}${page.path}" />
  </url>`
    )
    .join("")}

</urlset>`;

  return new NextResponse(sitemap, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate",
    },
  });
}
