import { getRequestConfig } from 'next-intl/server';
import { locales, mainLocales, seoLocales, defaultLocale } from '@/config/locales';
import type { Locale } from '@/config/locales';

// Re-export for backward compatibility
export { locales, mainLocales, seoLocales, defaultLocale };
export type { Locale };

type Dict = Record<string, any>;

// Deep-merge a locale dictionary over the English base so any key (or whole
// file) missing from a locale falls back to English instead of rendering a raw
// key / throwing MISSING_MESSAGE. Arrays are replaced wholesale by the override.
function deepMerge(base: Dict, override: Dict): Dict {
  const out: Dict = Array.isArray(base) ? [...base] : { ...base };
  for (const key of Object.keys(override)) {
    const o = override[key];
    const b = out[key];
    if (
      o && b &&
      typeof o === 'object' && typeof b === 'object' &&
      !Array.isArray(o) && !Array.isArray(b)
    ) {
      out[key] = deepMerge(b, o);
    } else {
      out[key] = o;
    }
  }
  return out;
}

export default getRequestConfig(async ({ requestLocale }) => {
  // next-intl 3.22+: the active locale arrives via the requestLocale promise.
  const requested = await requestLocale;
  const locale = requested && locales.includes(requested as any) ? requested : defaultLocale;

  // SEO-only locales ship a partial set of files; fully-translated locales
  // (defaultLocale + mainLocales) must have every file, so a load failure there
  // is a real error we want to surface rather than silently serve English.
  const isComplete = locale === defaultLocale || mainLocales.includes(locale as any);

  // Load one namespace with English as the fallback base.
  const load = async (name: string): Promise<Dict> => {
    const en = (await import(`../locales/${defaultLocale}/${name}.json`)).default as Dict;
    if (locale === defaultLocale) return en;
    if (isComplete) {
      // Let a missing/broken file in a fully-translated locale throw.
      const loc = (await import(`../locales/${locale}/${name}.json`)).default as Dict;
      return deepMerge(en, loc);
    }
    try {
      const loc = (await import(`../locales/${locale}/${name}.json`)).default as Dict;
      return deepMerge(en, loc);
    } catch {
      return en; // SEO-only locale: this namespace has no file yet.
    }
  };

  const [common, home, services, servicesDetails, about, contact, privacy, terms, seo, blog] = await Promise.all([
    load('common'),
    load('home'),
    load('services'),
    load('services-details'),
    load('about'),
    load('contact'),
    load('privacy'),
    load('terms'),
    load('seo'),
    load('blog'),
  ]);

  // Merge all translations with proper namespacing to support both flat and nested access
  const messages = {
    // Common translations - keep as namespace AND spread for backward compatibility
    common,
    ...common,
    // Home translations at root level (for HeroSection, AboutSection, etc.)
    ...home,
    // Also include home as a nested namespace (for ServicesSection, CTASection)
    home,
    // Page-specific content
    services,
    'services-details': servicesDetails,
    about,
    contact,
    privacy,
    terms,
    seo,
    blog,
  };

  return {
    locale,
    messages,
  };
});
