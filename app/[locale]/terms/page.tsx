import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { Metadata } from "next";
import { locales, getOgLocale } from "@/config/locales";
import { LEGAL_EFFECTIVE_DATE } from "@/lib/seo-helpers";

interface TermsPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params }: TermsPageProps): Promise<Metadata> {
  const t = await getTranslations({
    locale: params.locale,
    namespace: "terms.page"
  });

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.msaddi.com";
  const currentPath = `${params.locale}/terms`;
  const canonicalUrl = `${baseUrl}/${currentPath}`;

  // Generate hreflang alternates
  const languages = locales.reduce((acc, locale) => {
    acc[locale] = `${baseUrl}/${locale}/terms`;
    return acc;
  }, {} as Record<string, string>);

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ...languages,
        'x-default': `${baseUrl}/en/terms`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: canonicalUrl,
      siteName: "MSADDI.EST",
      locale: getOgLocale(params.locale),
      type: "website",
      images: [{ url: `${baseUrl}/og-image.png`, width: 1200, height: 630, alt: t("title") }],
    },
    twitter: {
      card: "summary",
      title: t("title"),
      description: t("description"),
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function TermsPage({ params }: TermsPageProps) {
  unstable_setRequestLocale(params.locale);
  const t = await getTranslations({
    locale: params.locale,
    namespace: "terms"
  });
  const tNav = await getTranslations({
    locale: params.locale,
    namespace: "common.nav"
  });
  const tFooter = await getTranslations({
    locale: params.locale,
    namespace: "common.footer"
  });
  const formattedEffectiveDate = new Intl.DateTimeFormat(params.locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${LEGAL_EFFECTIVE_DATE}T00:00:00Z`));

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.msaddi.com";
  const currentUrl = `${baseUrl}/${params.locale}/terms`;

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": tNav("home"),
        "item": `${baseUrl}/${params.locale}`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": t("page.title"),
        "item": currentUrl
      }
    ]
  };

  // WebPage Schema
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": currentUrl,
    "url": currentUrl,
    "name": t("page.title"),
    "description": t("page.description"),
    "inLanguage": params.locale,
    "isPartOf": {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      "url": baseUrl,
      "name": "MSADDI.EST"
    }
  };

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      <div className="min-h-screen bg-canvas pb-16 pt-32">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="mx-auto max-w-4xl">
          <h1 className="mb-8 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            {t("page.title")}
          </h1>

          <div className="prose prose-slate prose-lg max-w-none prose-headings:text-ink prose-p:text-ink-2 prose-li:text-ink-2 prose-a:text-steel prose-strong:text-ink">
            <p className="mb-8 text-lg text-ink-2">
              {t("page.lastUpdated")}: {formattedEffectiveDate}
            </p>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">
                {t("sections.acceptance.title")}
              </h2>
              <p>{t("sections.acceptance.content")}</p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">
                {t("sections.services.title")}
              </h2>
              <p>{t("sections.services.content")}</p>
              <ul className="mt-4 list-disc ps-6">
                <li>{t("sections.services.items.laser")}</li>
                <li>{t("sections.services.items.bending")}</li>
                <li>{t("sections.services.items.flanging")}</li>
                <li>{t("sections.services.items.custom")}</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">
                {t("sections.ordering.title")}
              </h2>
              <p>{t("sections.ordering.content")}</p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">
                {t("sections.pricing.title")}
              </h2>
              <p>{t("sections.pricing.content")}</p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">
                {t("sections.warranty.title")}
              </h2>
              <p>{t("sections.warranty.content")}</p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">
                {t("sections.liability.title")}
              </h2>
              <p>{t("sections.liability.content")}</p>
            </section>

            <section className="mb-8">
              <h2 className="mb-4 text-2xl font-bold text-ink">
                {t("sections.contact.title")}
              </h2>
              <p>{t("sections.contact.content")}</p>
              <p className="mt-4">
                <strong>MSADDI.EST</strong>
                <br />
                {tFooter("location")}
                <br />
                {t("sections.contact.email")}:{" "}
                <span className="num" dir="ltr">info@msaddi.com</span>
                <br />
                {t("sections.contact.phone")}:{" "}
                <span className="num" dir="ltr">+963 944 244 604</span>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}