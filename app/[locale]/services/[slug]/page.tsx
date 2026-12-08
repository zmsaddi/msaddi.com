import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { locales, isValidLocale, getOgLocale } from "@/config/locales";
import { generateBreadcrumbData, generateFAQData } from "@/config/seo";
import {
  generateAlternates,
  getFullUrl,
  getSchemaId,
  getImageUrl,
  ORGANIZATION_ID,
  LOGO_URL,
  SITE_URL,
} from "@/lib/seo-helpers";
import { ServiceDetailHero } from "@/components/sections/services/service-detail-hero";
import { ServiceDetailSpecs } from "@/components/sections/services/service-detail-specs";
import { ServiceDetailFeatures } from "@/components/sections/services/service-detail-features";
import { ServiceDetailProcess } from "@/components/sections/services/service-detail-process";
import { ServiceDetailGallery } from "@/components/sections/services/service-detail-gallery";
import { ServiceDetailFAQ } from "@/components/sections/services/service-detail-faq";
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

const SLUGS = Object.keys(SLUG_TO_KEY) as Slug[];

const SERVICE_TYPE: Record<ServiceKey, string> = {
  laserCutting: "Laser Cutting Services",
  cncBending: "CNC Bending Services",
  flangingDishing: "Flanging & Dishing Services",
  customFabrication: "Custom Metal Fabrication",
};

interface ServiceDetailPageProps {
  params: { locale: string; slug: string };
}

// Pre-render every locale × service slug at build time.
export function generateStaticParams() {
  return locales.flatMap((locale) => SLUGS.map((slug) => ({ locale, slug })));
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

  const title = t("title");
  const description = t("description");
  const ogImage = getImageUrl(`/images/demo/service-${slug}-demo.webp`);

  return {
    // Title already carries the brand suffix — absolute prevents the root
    // layout template from appending the brand again.
    title: { absolute: title },
    description,
    metadataBase: new URL(SITE_URL),
    alternates: generateAlternates(`services/${slug}`, locale),
    openGraph: {
      title,
      description,
      url: getFullUrl(locale, `services/${slug}`),
      siteName: "MSADDI.EST",
      locale: getOgLocale(locale),
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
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

  unstable_setRequestLocale(locale);

  const serviceKey = SLUG_TO_KEY[slug as Slug];

  const t = await getTranslations({
    locale,
    namespace: `services-details.${serviceKey}`,
  });
  const tNav = await getTranslations({ locale, namespace: "common.nav" });
  const tContact = await getTranslations({ locale, namespace: "contact.info" });

  // Service structured data — catalog-style rich result, linked to the Organization entity.
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": getSchemaId(`${locale}/services/${slug}`),
    name: t("hero.title"),
    description: t("meta.description"),
    serviceType: SERVICE_TYPE[serviceKey],
    category: "Metal Fabrication",
    url: getFullUrl(locale, `services/${slug}`),
    image: getImageUrl(`/images/demo/service-${slug}-demo.webp`),
    areaServed: { "@type": "Country", name: "Syria" },
    provider: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "MSADDI.EST",
      url: SITE_URL,
      logo: LOGO_URL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Aleppo",
        addressRegion: "Aleppo Governorate",
        addressCountry: "SY",
        streetAddress: "Al-Shaqeef Industrial Zone",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: tContact("items.phone.value"),
        email: tContact("items.email.value"),
        contactType: "Customer Service",
        availableLanguage: ["English", "Arabic", "Turkish"],
      },
    },
  };

  const breadcrumbJsonLd = generateBreadcrumbData(
    [
      { name: tNav("home"), url: "" },
      { name: tNav("services"), url: "/services" },
      { name: t("hero.title"), url: "" },
    ],
    locale
  );

  // FAQ — visible section + FAQPage JSON-LD from the same translated content.
  // Directly answers the specific buyer/AI questions (capacity, materials,
  // precision, service area) that Google AI Overviews and answer engines cite.
  const faqItems = t.raw("faq.items") as Array<{ q: string; a: string }>;
  const faqTitle = t("faq.title");
  const faqJsonLd = generateFAQData(
    faqItems.map((item) => ({ question: item.q, answer: item.a }))
  );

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <ServiceDetailHero serviceKey={serviceKey} />
      <ServiceDetailSpecs serviceKey={serviceKey} />
      <ServiceDetailFeatures serviceKey={serviceKey} />
      <ServiceDetailProcess serviceKey={serviceKey} />
      <ServiceDetailGallery serviceKey={serviceKey} />
      <ServiceDetailFAQ title={faqTitle} items={faqItems} />
      <ServiceDetailCTA serviceKey={serviceKey} />
    </>
  );
}
