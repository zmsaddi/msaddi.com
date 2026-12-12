import { NextResponse } from "next/server";
import { env } from "@/lib/env";
import { locales } from "@/config/locales";
import { BLOG_SLUGS } from "@/config/blog";
import { availableLocales, localesWithBlog } from "@/lib/blog";
import { SITE_LASTMOD } from "@/lib/seo-helpers";

export async function GET() {
  const baseUrl = env.NEXT_PUBLIC_SITE_URL;
  const languages = locales;

  // Main pages with their priorities and change frequencies for better SEO
  const mainPages = [
    { path: "", priority: "1.0", changefreq: "daily" },
    { path: "/services", priority: "0.9", changefreq: "weekly" },
    { path: "/about", priority: "0.8", changefreq: "monthly" },
    { path: "/contact", priority: "0.9", changefreq: "monthly" },
    { path: "/privacy", priority: "0.5", changefreq: "yearly" },
    { path: "/terms", priority: "0.5", changefreq: "yearly" },
  ];

  // Service detail pages - ALL 9 languages
  const servicePages = [
    { slug: "laser-cutting", priority: "0.9", changefreq: "weekly" },
    { slug: "cnc-bending", priority: "0.9", changefreq: "weekly" },
    { slug: "flanging-dishing", priority: "0.9", changefreq: "weekly" },
    { slug: "custom-fabrication", priority: "0.9", changefreq: "weekly" },
  ];

  const currentDate = SITE_LASTMOD; // Stable last-modified date (see seo-helpers)

  // Helper function to generate URL entries with hreflang. `langsList` limits
  // the URL + its alternates to the locales where the page exists (defaults to
  // every locale); partially-translated blog articles pass a shorter list.
  const generateUrlEntry = (
    path: string,
    priority: string,
    changefreq: string,
    includeImage = false,
    langsList: readonly string[] = languages,
  ) => {
    const xDefault = langsList.includes("en") ? "en" : langsList[0] ?? "en";
    return langsList
      .map(
        (lang) => `
  <url>
    <loc>${baseUrl}/${lang}${path}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${includeImage && path === "" ? `
    <image:image>
      <image:loc>${baseUrl}/logo.png</image:loc>
      <image:title>MSADDI.EST Logo</image:title>
      <image:caption>MSADDI.EST - Leading Sheet Metal Fabrication in Syria</image:caption>
    </image:image>` : ""}${langsList
      .map(
        (altLang) => `
    <xhtml:link
      rel="alternate"
      hreflang="${altLang}"
      href="${baseUrl}/${altLang}${path}" />`
      )
      .join("")}
    <xhtml:link
      rel="alternate"
      hreflang="x-default"
      href="${baseUrl}/${xDefault}${path}" />
  </url>`
      )
      .join("");
  };

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">

  <!-- Main Pages - All 9 Languages (${languages.length * mainPages.length} URLs) -->
  ${mainPages.map((page) => generateUrlEntry(page.path, page.priority, page.changefreq, page.path === "")).join("")}

  <!-- Service Detail Pages - All 9 Languages (${languages.length * servicePages.length} URLs) -->
  ${servicePages.map((service) => generateUrlEntry(`/services/${service.slug}`, service.priority, service.changefreq)).join("")}

  <!-- Blog index + articles - Only locales with real translated content -->
  ${generateUrlEntry("/blog", "0.7", "weekly", false, localesWithBlog())}
  ${BLOG_SLUGS.map((slug) => generateUrlEntry(`/blog/${slug}`, "0.7", "monthly", false, availableLocales(slug))).join("")}

</urlset>`;

  return new NextResponse(sitemap, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate",
    },
  });
}