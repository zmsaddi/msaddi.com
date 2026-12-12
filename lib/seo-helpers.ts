/**
 * SEO Helper Functions
 *
 * Provides utility functions for consistent SEO metadata generation
 * including alternates, canonical URLs, and schema.org markup
 */

import { locales } from "@/config/locales";

/**
 * The canonical base URL for the site
 * Always use this for schema.org, Open Graph, and other metadata
 */
export const SITE_URL = "https://www.msaddi.com";

/**
 * Last meaningful content-update date, in YYYY-MM-DD form, used as the sitemap
 * <lastmod> for every URL. Deliberately a fixed editorial date, not a clock:
 * a per-request `new Date()` stamps "today" on every crawl, and even a
 * build-time `new Date()` advances on every rebuild with no content change —
 * both teach search engines to ignore lastmod. Bump this when site content
 * actually changes.
 */
export const SITE_LASTMOD = "2026-12-12";

/**
 * Fixed effective / last-updated date for legal policies (Privacy & Terms).
 * Never compute this with `new Date()` at render/build time.
 */
export const LEGAL_EFFECTIVE_DATE = "2026-12-12";

/**
 * Generate language alternates for a given path
 * Includes all supported locales + x-default
 *
 * @param path - The path without locale (e.g., "/services/laser-cutting")
 * @param currentLocale - The current locale (optional, for canonical URL)
 * @returns Object with canonical and languages alternates
 */
export function generateAlternates(
  path: string,
  currentLocale?: string,
  localesList: readonly string[] = locales,
) {
  // Remove leading slash if present
  const cleanPath = path.startsWith("/") ? path.substring(1) : path;

  // Generate alternate links only for the locales where the page actually
  // exists (defaults to every locale). Advertising an alternate that 404s
  // confuses crawlers, so partially-translated content passes a shorter list.
  const languages = [...localesList].reduce((acc, lang) => {
    acc[lang] = `${SITE_URL}/${lang}/${cleanPath}`;
    return acc;
  }, {} as Record<string, string>);

  // x-default points to English when available, otherwise the first available
  // locale, so it never references a missing page.
  const xDefault = localesList.includes("en") ? "en" : localesList[0] ?? "en";
  languages['x-default'] = `${SITE_URL}/${xDefault}/${cleanPath}`;

  return {
    canonical: currentLocale ? `${SITE_URL}/${currentLocale}/${cleanPath}` : undefined,
    languages,
  };
}

/**
 * Generate full URL for a given path and locale
 *
 * @param locale - The locale code
 * @param path - The path without locale (e.g., "/services/laser-cutting")
 * @returns Full URL with SITE_URL
 */
export function getFullUrl(locale: string, path: string): string {
  const cleanPath = path.startsWith("/") ? path.substring(1) : path;
  return `${SITE_URL}/${locale}/${cleanPath}`;
}

/**
 * Generate schema.org IDs consistently
 *
 * @param path - The path for the ID (e.g., "/services/laser-cutting")
 * @returns Full schema.org @id URL
 */
export function getSchemaId(path: string): string {
  const cleanPath = path.startsWith("/") ? path.substring(1) : path;
  return `${SITE_URL}/${cleanPath}`;
}

/**
 * Get organization schema.org @id
 * Always use this for referencing the organization in schema markup
 */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/**
 * Get organization logo URL
 */
export const LOGO_URL = `${SITE_URL}/logo.png`;

/**
 * Generate full image URL
 *
 * @param imagePath - Path to image (e.g., "/images/demo/service.webp")
 * @returns Full image URL with SITE_URL
 */
export function getImageUrl(imagePath: string): string {
  const cleanPath = imagePath.startsWith("/") ? imagePath.substring(1) : imagePath;
  return `${SITE_URL}/${cleanPath}`;
}
