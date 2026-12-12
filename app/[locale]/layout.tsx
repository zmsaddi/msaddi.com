import { Inter, Almarai, IBM_Plex_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import WhatsAppButtonDynamic from "@/components/ui/whatsapp-button-dynamic";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { isValidLocale, isRTL, locales, type Locale } from "@/config/locales";

// ⚡ PERFORMANCE: Optimized Font Loading — only used weights are loaded.

// Primary typeface for Latin & Turkish locales (includes latin-ext so Turkish
// İ, ş, Ş, ğ, Ğ and European diacritics render uniformly without mid-word fallback).
const inter = Inter({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

// Redesign 2026-12 · Almarai — primary typeface for Arabic pages, headings + body.
const almarai = Almarai({
  weight: ["400", "700", "800"],
  subsets: ["arabic"],
  display: "swap",
  variable: "--font-almarai",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

// Redesign 2026-12 · IBM Plex Mono — numbers, measurements and prices (.num).
const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  preload: false,
  fallback: ["ui-monospace", "monospace"],
});

// Pre-render all locales at build time (static generation + CDN caching).
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isValidLocale(locale)) {
    notFound();
  }

  // Opt into static rendering for this locale.
  unstable_setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations("accessibility");
  const dir = isRTL(locale as Locale) ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${almarai.variable} ${plexMono.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* ⚡ Performance: only a real cross-origin hint remains — next/font
            self-hosts the fonts from our own origin, so no Google Fonts CDN
            connection is ever made. */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        {/* ♿ No-JS / pre-hydration safety net: entrance animations set an
            inline opacity:0 that Framer Motion animates to 1 after hydration.
            Without JS that style would hide the content permanently, so force
            it visible when scripting is unavailable. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important}`}</style>
        </noscript>
      </head>
      <body
        className={`${locale === "ar" ? "font-almarai" : "font-sans"} antialiased min-h-screen flex flex-col bg-canvas text-ink`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <MotionConfig reducedMotion="user">
            <ThemeProvider
              attribute="class"
              defaultTheme="light"
              forcedTheme="light"
              enableSystem={false}
              disableTransitionOnChange
            >
              <a href="#main" className="skip-to-content">
                {t("skipToContent")}
              </a>
              <Header />
              <main id="main" className="flex-grow">
                {children}
              </main>
              <Footer />
              <WhatsAppButtonDynamic />
            </ThemeProvider>
          </MotionConfig>
          <GoogleAnalytics />
          {/* Vercel Analytics & Speed Insights serve their scripts from /_vercel/*,
              which only exists on Vercel. Rendering them elsewhere (local dev,
              `next start`) just logs "Failed to load script" to the console, so
              gate them to Vercel deployments to keep the console clean. */}
          {process.env.VERCEL ? (
            <>
              <Analytics />
              <SpeedInsights />
            </>
          ) : null}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
