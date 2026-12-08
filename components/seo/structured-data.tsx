import { getTranslations } from "next-intl/server";
import { seoConfig, generateBreadcrumbData, generateFAQData } from "@/config/seo";

interface StructuredDataProps {
  page: "home" | "services" | "about" | "contact";
  locale: string;
}

export async function StructuredData({ page, locale }: StructuredDataProps) {
  const tNav = await getTranslations({ locale, namespace: "common.nav" });
  const tSeo = await getTranslations({ locale, namespace: "seo" });

  // Organization structured data (appears on all pages)
  const organizationData = seoConfig.structuredData.organization;

  // WebSite entity (site-wide) — resolves `#website` references used elsewhere
  // and makes the site eligible for the brand sitelinks treatment.
  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.msaddi.com/#website",
    url: "https://www.msaddi.com",
    name: "MSADDI.EST",
    inLanguage: locale,
    publisher: { "@id": "https://www.msaddi.com/#organization" },
  };

  // Local business data (appears on home and contact pages)
  const localBusinessData = seoConfig.structuredData.localBusiness;

  // Services data (appears on services page)
  const servicesData = seoConfig.structuredData.services;

  // Breadcrumb data - using translated navigation labels
  const breadcrumbPaths = {
    home: [],
    services: [
      { name: tNav("home"), url: "/" },
      { name: tNav("services"), url: "/services" }
    ],
    about: [
      { name: tNav("home"), url: "/" },
      { name: tNav("about"), url: "/about" }
    ],
    contact: [
      { name: tNav("home"), url: "/" },
      { name: tNav("contact"), url: "/contact" }
    ]
  };

  const breadcrumbData = breadcrumbPaths[page].length > 0
    ? generateBreadcrumbData(breadcrumbPaths[page], locale)
    : null;

  // FAQ data (appears on home page) - using translated FAQ content
  const faqData = page === "home" ? generateFAQData(
    Array.from({ length: 7 }, (_, i) => ({
      question: tSeo(`faq.items.${i}.question`),
      answer: tSeo(`faq.items.${i}.answer`)
    }))
  ) : null;

  // Combine all structured data
  const structuredDataArray = [
    organizationData,
    websiteData,
    page === "home" || page === "contact" ? localBusinessData : null,
    page === "services" ? servicesData : null,
    breadcrumbData,
    faqData
  ].filter(Boolean);

  // Render JSON-LD as plain <script> tags in the server HTML so crawlers see
  // Organization / LocalBusiness / FAQ / Breadcrumb data on the first pass.
  return (
    <>
      {structuredDataArray.map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data),
          }}
        />
      ))}
    </>
  );
}