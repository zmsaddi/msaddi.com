import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { ArrowRight, Download, Clock, Calendar } from "lucide-react";
import { locales, isValidLocale, getOgLocale } from "@/config/locales";
import { BLOG_SLUGS, getBlogPost } from "@/config/blog";
import { getArticle, isArticleAvailable, availableLocales } from "@/lib/blog";
import ArticleProtection from "@/components/blog/article-protection";
import { generateBreadcrumbData } from "@/config/seo";
import {
  generateAlternates,
  getFullUrl,
  getImageUrl,
  getSchemaId,
  ORGANIZATION_ID,
  LOGO_URL,
  SITE_URL,
} from "@/lib/seo-helpers";

interface BlogArticlePageProps {
  params: { locale: string; slug: string };
}

// Only the (locale, slug) pairs from generateStaticParams exist; any other
// combination (e.g. a locale with no translation yet) returns a hard 404
// instead of being rendered on demand as a soft-404 (HTTP 200 not-found page).
export const dynamicParams = false;

export function generateStaticParams() {
  // Only pre-render a (locale, slug) where the article actually renders —
  // its own translation or the English fallback exists. Untranslated locales
  // simply have no page for that slug (no 404), and appear as translations land.
  return locales.flatMap((locale) =>
    BLOG_SLUGS.filter((slug) => isArticleAvailable(locale, slug)).map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params: { locale, slug },
}: BlogArticlePageProps): Promise<Metadata> {
  if (!isValidLocale(locale) || !BLOG_SLUGS.includes(slug)) return {};

  const post = getBlogPost(slug)!;
  const article = getArticle(locale, slug);
  if (!article) return {};

  const ogImage = getImageUrl(post.image);

  return {
    title: article.title,
    description: article.description,
    metadataBase: new URL(SITE_URL),
    alternates: generateAlternates(`blog/${slug}`, locale, availableLocales(slug)),
    openGraph: {
      title: article.title,
      description: article.description,
      url: getFullUrl(locale, `blog/${slug}`),
      siteName: "MSADDI.EST",
      locale: getOgLocale(locale),
      type: "article",
      publishedTime: post.date,
      images: [{ url: ogImage, width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  };
}

export default async function BlogArticlePage({
  params: { locale, slug },
}: BlogArticlePageProps) {
  if (!isValidLocale(locale) || !BLOG_SLUGS.includes(slug)) {
    notFound();
  }

  unstable_setRequestLocale(locale);

  const post = getBlogPost(slug)!;
  const article = getArticle(locale, slug);
  if (!article) notFound();

  const tIndex = await getTranslations({ locale, namespace: "blog.index" });
  const tNav = await getTranslations({ locale, namespace: "common.nav" });

  const formattedDate = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(post.date));

  // BlogPosting structured data — authored and published by the Organization.
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": getSchemaId(`${locale}/blog/${slug}`),
    headline: article.title,
    description: article.description,
    image: getImageUrl(post.image),
    inLanguage: locale,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: { "@type": "WebPage", "@id": getFullUrl(locale, `blog/${slug}`) },
    author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "MSADDI.EST" },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "MSADDI.EST",
      logo: { "@type": "ImageObject", url: LOGO_URL },
    },
    isAccessibleForFree: true,
    copyrightYear: new Date(post.date).getFullYear(),
    copyrightHolder: { "@type": "Organization", "@id": ORGANIZATION_ID, name: "MSADDI.EST" },
    copyrightNotice: `© ${new Date(post.date).getFullYear()} MSADDI.EST. All rights reserved.`,
    creditText: "MSADDI.EST",
    license: getFullUrl(locale, "terms"),
  };

  const breadcrumbJsonLd = generateBreadcrumbData(
    [
      { name: tNav("home"), url: "" },
      { name: tIndex("title"), url: "/blog" },
      { name: article.title, url: "" },
    ],
    locale
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="pt-24 lg:pt-32 pb-16 lg:pb-24">
        <div className="container-custom max-w-3xl">
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-2 text-responsive-sm font-medium text-primary hover:underline mb-6"
          >
            <ArrowRight className="w-4 h-4 rotate-180 rtl:rotate-0" />
            {tIndex("allArticles")}
          </Link>

          <h1 className="text-responsive-4xl font-heading font-bold text-text-primary mb-4">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-responsive-sm text-text-tertiary mb-8">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formattedDate}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {article.readTime} {tIndex("minRead")}
            </span>
            {post.download && (
              <a
                href="#download"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium hover:bg-primary/15 transition-colors"
              >
                <Download className="w-4 h-4" />
                {tIndex("pdfBadge")}
              </a>
            )}
          </div>

          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-10">
            <Image
              src={post.image}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <ArticleProtection
            copyLabel={tIndex("copyLabel")}
            pdfLabel={post.download ? tIndex("copyPdfLabel") : undefined}
          />
          <div className="article-body prose prose-slate lg:prose-lg max-w-none dark:prose-invert prose-headings:font-heading prose-a:text-primary prose-th:text-start">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              remarkRehypeOptions={{
                footnoteLabel: tIndex("sourcesLabel"),
                footnoteLabelProperties: {},
              }}
              components={{
                table: ({ node, ...props }) => (
                  <div className="overflow-x-auto">
                    <table {...props} />
                  </div>
                ),
                img: ({ node, src, alt, ...props }) => {
                  const href = typeof src === "string" ? src : undefined;
                  return (
                    <a
                      className="diagram-link"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={href} alt={alt ?? ""} loading="lazy" {...props} />
                    </a>
                  );
                },
                a: ({ node, href, children, ...props }) => {
                  const isExternal =
                    typeof href === "string" &&
                    /^https?:\/\//.test(href) &&
                    !href.includes("msaddi.com");
                  return (
                    <a
                      href={href}
                      {...(isExternal
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      {...props}
                    >
                      {children}
                    </a>
                  );
                },
              }}
            >
              {article.content}
            </ReactMarkdown>
          </div>

          <p className="mt-10 pt-6 border-t border-outline text-responsive-xs text-text-tertiary">
            {tIndex("rightsNotice", { year: String(new Date(post.date).getFullYear()) })}
          </p>

          {post.download && (
            <a
              id="download"
              href={post.download.file}
              download
              className="scroll-mt-28 mt-10 flex items-center gap-3 p-5 rounded-2xl bg-primary/5 border-2 border-primary/30 hover:border-primary hover:shadow-elevation-2 transition-all"
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 text-primary shrink-0">
                <Download className="w-5 h-5" />
              </span>
              <span className="flex flex-col">
                <span className="text-responsive-base font-medium text-text-primary">
                  {tIndex("downloadLabel")}
                  <span className="ms-2 text-responsive-sm text-text-tertiary uppercase">
                    {post.download.lang}
                  </span>
                </span>
                <span className="text-responsive-sm text-text-tertiary mt-0.5">
                  {tIndex("downloadHint")}
                </span>
              </span>
            </a>
          )}

          <div className="mt-12 text-center p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-outline">
            <h2 className="text-responsive-2xl font-heading font-bold text-text-primary mb-2">
              {tIndex("ctaTitle")}
            </h2>
            <p className="text-responsive-base text-text-secondary mb-5">
              {tIndex("ctaText")}
            </p>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-elevation-2"
            >
              {tIndex("ctaButton")}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
