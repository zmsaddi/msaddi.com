import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { locales, isValidLocale } from "@/config/locales";
import { ServiceDetailHero } from "@/components/sections/services/service-detail-hero";
import { ServiceDetailSpecs } from "@/components/sections/services/service-detail-specs";
import { ServiceDetailFeatures } from "@/components/sections/services/service-detail-features";
import { ServiceDetailProcess } from "@/components/sections/services/service-detail-process";
import { ServiceDetailGallery } from "@/components/sections/services/service-detail-gallery";
import { ServiceDetailCTA } from "@/components/sections/services/service-detail-cta";

// Map URL slug -> translation/service key used by the detail components.
const SLUG_TO_KEY = {
  "laser-cutting": "laserCutting",
  "cnc-bending": "cncBending",
  "flanging-dishing": "flangingDishing",
  "custom-fabrication": "customFabrication",
} as const;

type Slug = keyof typeof SLUG_TO_KEY;
type ServiceKey = (typeof SLUG_TO_KEY)[Slug];

interface ServiceDetailPageProps {
  params: { locale: string; slug: string };
}

export async function generateMetadata({
  params: { locale, slug },
}: ServiceDetailPageProps): Promise<Metadata> {
  if (!isValidLocale(locale) || !(slug in SLUG_TO_KEY)) {
    return {};
  }

  const serviceKey = SLUG_TO_KEY[slug as Slug];
  const t = await getTranslations({
    locale,
    namespace: `services-details.${serviceKey}.meta`,
  });

  const baseUrl = "https://www.msaddi.com";
  const path = `/${locale}/services/${slug}`;
  const url = `${baseUrl}${path}`;

  const languages = [...locales].reduce((acc, lang) => {
    acc[lang] = `${baseUrl}/${lang}/services/${slug}`;
    return acc;
  }, {} as Record<string, string>);
  languages["x-default"] = `${baseUrl}/en/services/${slug}`;

  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    metadataBase: new URL(baseUrl),
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      siteName: "MSADDI.EST",
      locale: locale === "ar" ? "ar_SY" : locale === "tr" ? "tr_TR" : "en_US",
      type: "website",
      images: [
        {
          url: `${baseUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${baseUrl}/og-image.png`],
    },
    robots: { index: true, follow: true },
  };
}

export default async function ServiceDetailPage({
  params: { locale, slug },
}: ServiceDetailPageProps) {
  if (!isValidLocale(locale) || !(slug in SLUG_TO_KEY)) {
    notFound();
  }

  const serviceKey = SLUG_TO_KEY[slug as Slug] as ServiceKey;

  const t = await getTranslations({
    locale,
    namespace: `services-details.${serviceKey}`,
  });
  const tNav = await getTranslations({ locale, namespace: "common.nav" });

  const baseUrl = "https://www.msaddi.com";

  // Service / Product structured data — gives each service a catalog-style rich result.
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t("hero.title"),
    description: t("meta.description"),
    serviceType: t("hero.title"),
    url: `${baseUrl}/${locale}/services/${slug}`,
    image: `${baseUrl}/images/demo/service-${slug}-demo.webp`,
    areaServed: ["Aleppo", "Syria", "Middle East"],
    provider: {
      "@type": "Organization",
      name: "MSADDI.EST",
      url: baseUrl,
      logo: `${baseUrl}/logo.png`,
      telephone: "+963944244604",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: tNav("home"),
        item: `${baseUrl}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: tNav("services"),
        item: `${baseUrl}/${locale}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: t("hero.title"),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <ServiceDetailHero serviceKey={serviceKey} />
      <ServiceDetailSpecs serviceKey={serviceKey} />
      <ServiceDetailFeatures serviceKey={serviceKey} />
      <ServiceDetailProcess serviceKey={serviceKey} />
      <ServiceDetailGallery serviceKey={serviceKey} />
      <ServiceDetailCTA serviceKey={serviceKey} />
    </>
  );
}
