import { Metadata } from "next";
import { seoConfig, getKeywordsForPage } from "@/config/seo";
import { locales, getOgLocale } from "@/config/locales";

interface GenerateMetadataProps {
  title?: string;
  description?: string;
  keywords?: string[];
  path: string;
  locale: string;
  page: "home" | "services" | "about" | "contact";
}

export function generatePageMetadata({
  title,
  description,
  keywords,
  path,
  locale,
  page,
}: GenerateMetadataProps): Metadata {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.msaddi.com";
  const url = `${baseUrl}${path}`;

  // Get SEO config values
  const seoTitle = title || seoConfig.titleTemplates[locale as keyof typeof seoConfig.titleTemplates]?.[page] || seoConfig.titleTemplates.en[page];
  const seoDescription = description || seoConfig.metaDescriptions[locale as keyof typeof seoConfig.metaDescriptions]?.[page] || seoConfig.metaDescriptions.en[page];
  const seoKeywords = keywords || getKeywordsForPage(page, locale);

  // Generate alternate languages including x-default
  const alternateLanguages = [...locales].reduce((acc, lang) => {
    const pagePath = path.replace(`/${locale}`, `/${lang}`);
    acc[lang] = `${baseUrl}${pagePath}`;
    return acc;
  }, {} as Record<string, string>);

  // Add x-default pointing to English version
  alternateLanguages['x-default'] = `${baseUrl}${path.replace(`/${locale}`, '/en')}`;

  const alternates = {
    canonical: url,
    languages: alternateLanguages
  };

  // Site verification codes come from environment variables so the owner can
  // paste the real Search Console / Yandex code in Vercel without a code change.
  // When unset, no (fake) verification meta tag is emitted.
  const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const yandexVerification = process.env.NEXT_PUBLIC_YANDEX_SITE_VERIFICATION;
  const verification =
    googleVerification || yandexVerification
      ? {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(yandexVerification ? { yandex: yandexVerification } : {}),
        }
      : undefined;

  return {
    // Page titles already carry the brand suffix, so mark them absolute to stop
    // the root layout's title template from appending the brand a second time.
    title: { absolute: seoTitle },
    description: seoDescription,
    keywords: seoKeywords.join(", "),
    authors: [{ name: "MSADDI.EST" }],
    creator: "MSADDI.EST",
    publisher: "MSADDI.EST",
    metadataBase: new URL(baseUrl),
    alternates,
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: url,
      siteName: "MSADDI.EST",
      locale: getOgLocale(locale),
      type: "website",
      images: [
        {
          url: `${baseUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: "MSADDI.EST - Sheet Metal Fabrication",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: [`${baseUrl}/og-image.png`],
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    ...(verification ? { verification } : {}),
  };
}