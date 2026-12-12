import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { ArrowRight, Clock } from "lucide-react";
import { locales, isValidLocale, getOgLocale } from "@/config/locales";
import { BLOG_POSTS } from "@/config/blog";
import { getArticle, localesWithBlog } from "@/lib/blog";
import { buttonClassName } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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
  const activeBlogLocales = localesWithBlog();
  const hasArticles = activeBlogLocales.includes(locale);

  return {
    title: { absolute: title },
    description,
    metadataBase: new URL(SITE_URL),
    alternates: generateAlternates("blog", locale, hasArticles ? activeBlogLocales : [locale, ...activeBlogLocales]),
    openGraph: {
      title,
      description,
      url: getFullUrl(locale, "blog"),
      siteName: "MSADDI.EST",
      locale: getOgLocale(locale),
      type: "website",
      images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: title }],
    },
    robots: { index: hasArticles, follow: true },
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

      <section className="bg-canvas pb-16 pt-28 md:pb-24 lg:pt-32">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="mb-12 max-w-3xl">
            <h1 className="mb-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-6xl">
              {t("index.title")}
            </h1>
            <p className="text-lg leading-relaxed text-ink-2">
              {t("index.subtitle")}
            </p>
          </div>

          {posts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/${locale}/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[10px] border border-line bg-card shadow-[0_1px_2px_rgba(22,25,29,0.04),0_8px_24px_-12px_rgba(22,25,29,0.12)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-line-2 hover:shadow-[0_2px_4px_rgba(22,25,29,0.06),0_16px_40px_-16px_rgba(22,25,29,0.2)]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-steel">
                    <Image
                      src={post.image}
                      alt={post.article!.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex items-center gap-3 text-xs text-ink-3">
                      <span>{dateFormatter.format(new Date(post.date))}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        <span className="num">{post.article!.readTime}</span> {t("index.minRead")}
                      </span>
                    </div>
                    <h2 className="mb-2 text-lg font-bold text-ink transition-colors group-hover:text-steel">
                      {post.article!.title}
                    </h2>
                    <p className="mb-4 flex-1 text-sm leading-relaxed text-ink-2">
                      {post.article!.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-steel">
                      {t("index.readArticle")}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="grid-hairline rounded-[12px] bg-steel-dark p-10 text-center">
              <h2 className="mb-2 text-2xl font-extrabold tracking-tight text-white">
                {t("index.ctaTitle")}
              </h2>
              <p className="mx-auto mb-6 max-w-xl text-steel-light">
                {t("index.ctaText")}
              </p>
              <Link
                href={`/${locale}/contact`}
                className={cn(buttonClassName("steel", "md"), "group bg-white text-ink hover:bg-steel-light")}
              >
                {t("index.ctaButton")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
