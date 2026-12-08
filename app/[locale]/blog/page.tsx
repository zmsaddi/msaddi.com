import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { ArrowRight, Clock } from "lucide-react";
import { locales, isValidLocale, getOgLocale } from "@/config/locales";
import { BLOG_POSTS } from "@/config/blog";
import { getArticle } from "@/lib/blog";
import { generateBreadcrumbData } from "@/config/seo";
import {
  generateAlternates,
  getFullUrl,
  getImageUrl,
  getSchemaId,
  ORGANIZATION_ID,
  SITE_URL,
} from "@/lib/seo-helpers";

interface BlogIndexPageProps {
  params: { locale: string };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params: { locale },
}: BlogIndexPageProps): Promise<Metadata> {
  if (!isValidLocale(locale)) return {};

  const t = await getTranslations({ locale, namespace: "blog.meta" });
  const title = t("title");
  const description = t("description");

  return {
    title: { absolute: title },
    description,
    metadataBase: new URL(SITE_URL),
    alternates: generateAlternates("blog", locale),
    openGraph: {
      title,
      description,
      url: getFullUrl(locale, "blog"),
      siteName: "MSADDI.EST",
      locale: getOgLocale(locale),
      type: "website",
    },
    robots: { index: true, follow: true },
  };
}

export default async function BlogIndexPage({ params: { locale } }: BlogIndexPageProps) {
  if (!isValidLocale(locale)) {
    return null;
  }

  unstable_setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "blog" });
  const tNav = await getTranslations({ locale, namespace: "common.nav" });

  const dateFormatter = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  // Resolve each post's localized title/excerpt from its Markdown front-matter.
  const posts = BLOG_POSTS.map((post) => ({
    ...post,
    article: getArticle(locale, post.slug),
  })).filter((p) => p.article !== null);

  // Blog structured data listing every article.
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": getSchemaId(`${locale}/blog`),
    url: getFullUrl(locale, "blog"),
    name: t("index.title"),
    description: t("meta.description"),
    inLanguage: locale,
    publisher: { "@id": ORGANIZATION_ID },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.article!.title,
      description: post.article!.description,
      url: getFullUrl(locale, `blog/${post.slug}`),
      image: getImageUrl(post.image),
      datePublished: post.date,
      inLanguage: locale,
      author: { "@id": ORGANIZATION_ID },
    })),
  };

  const breadcrumbJsonLd = generateBreadcrumbData(
    [
      { name: tNav("home"), url: "" },
      { name: t("index.title"), url: "/blog" },
    ],
    locale
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="pt-24 lg:pt-32 pb-16 lg:pb-24">
        <div className="container-custom">
          <div className="max-w-3xl mb-12">
            <h1 className="text-responsive-4xl font-heading font-bold text-text-primary mb-4">
              {t("index.title")}
            </h1>
            <p className="text-responsive-lg text-text-secondary leading-relaxed">
              {t("index.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/${locale}/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl bg-surface-white border border-outline overflow-hidden hover:shadow-elevation-3 hover:border-primary/30 transition-all duration-300"
              >
                <div className="relative w-full aspect-[16/9] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.article!.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center gap-3 text-responsive-xs text-text-tertiary mb-3">
                    <span>{dateFormatter.format(new Date(post.date))}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.article!.readTime} {t("index.minRead")}
                    </span>
                  </div>
                  <h2 className="text-responsive-lg font-heading font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
                    {post.article!.title}
                  </h2>
                  <p className="text-responsive-sm text-text-secondary leading-relaxed mb-4 flex-1">
                    {post.article!.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-responsive-sm font-medium text-primary">
                    {t("index.readArticle")}
                    <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
