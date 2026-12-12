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
import { buttonClassName } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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

      <article className="bg-canvas pb-16 pt-28 md:pb-24 lg:pt-32">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 md:px-8 lg:px-12">
          <Link
            href={`/${locale}/blog`}
            className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-steel hover:underline"
          >
            <ArrowRight className="h-4 w-4 rotate-180 rtl:rotate-0" />
            {tIndex("allArticles")}
          </Link>

          <h1 className="mb-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            {article.title}
          </h1>
          <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-ink-3">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {formattedDate}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span className="num">{article.readTime}</span> {tIndex("minRead")}
            </span>
            {post.download && post.download.lang === locale && (
              <a
                href="#download"
                className="inline-flex items-center gap-1.5 rounded-full bg-steel-soft px-3 py-1 font-bold text-steel transition-colors hover:bg-steel/15"
              >
                <Download className="h-4 w-4" />
                {tIndex("pdfBadge")}
              </a>
            )}
          </div>

          <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden rounded-xl bg-steel">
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
            pdfLabel={post.download && post.download.lang === locale ? tIndex("copyPdfLabel") : undefined}
          />
          <div className="article-body prose prose-slate lg:prose-lg max-w-none prose-headings:text-ink prose-p:text-ink-2 prose-li:text-ink-2 prose-strong:text-ink prose-a:text-steel prose-a:font-bold prose-th:text-start">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              remarkRehypeOptions={{
                footnoteLabel: tIndex("sourcesLabel"),
                footnoteLabelProperties: {},
              }}
              components={{
                table: ({ node: _node, ...props }) => (
                  <div className="overflow-x-auto">
                    <table {...props} />
                  </div>
                ),
                img: ({ node: _node, src, alt, ...props }) => {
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
                a: ({ node: _node, href, children, ...props }) => {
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

          <p className="mt-10 border-t border-line pt-6 text-xs text-ink-3">
            {tIndex("rightsNotice", { year: String(new Date(post.date).getFullYear()) })}
          </p>

          {post.download && post.download.lang === locale && (
            <a
              id="download"
              href={post.download.file}
              download
              className="mt-10 flex scroll-mt-28 items-center gap-3 rounded-[10px] border border-line-2 bg-canvas-2 p-5 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-steel hover:shadow-[0_8px_24px_-12px_rgba(22,25,29,0.2)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-steel-soft text-steel">
                <Download className="h-5 w-5" />
              </span>
              <span className="flex flex-col">
                <span className="font-bold text-ink">
                  {tIndex("downloadLabel")}
                  <span className="num ms-2 text-sm uppercase text-ink-3">
                    {post.download.lang}
                  </span>
                </span>
                <span className="mt-0.5 text-sm text-ink-2">
                  {tIndex("downloadHint")}
                </span>
              </span>
            </a>
          )}

          <div className="grid-hairline mt-12 rounded-[12px] bg-steel-dark p-8 text-center">
            <h2 className="mb-2 text-2xl font-extrabold tracking-tight text-white">
              {tIndex("ctaTitle")}
            </h2>
            <p className="mb-6 text-steel-light">
              {tIndex("ctaText")}
            </p>
            <Link
              href={`/${locale}/contact`}
              className={cn(buttonClassName("steel", "md"), "group bg-white text-ink hover:bg-steel-light")}
            >
              {tIndex("ctaButton")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
