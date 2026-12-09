import dynamic from "next/dynamic";
import { unstable_setRequestLocale } from "next-intl/server";
import { ContactHero } from "@/components/sections/contact/contact-hero";
import { ContactForm } from "@/components/sections/contact/contact-form";
import { ContactInfo } from "@/components/sections/contact/contact-info";
import { StructuredData } from "@/components/seo/structured-data";
import { generatePageMetadata } from "@/components/seo/seo-meta";

// ⚡ PERFORMANCE: Lazy load Google Maps (heavy component ~30KB)
// Maps are below the fold and contain Google Maps SDK
// Loading dynamically reduces initial bundle size significantly
const MapSection = dynamic(
  () => import("@/components/sections/contact/map-section").then(mod => ({ default: mod.MapSection })),
  {
    ssr: false, // Don't SSR maps (requires browser APIs)
    loading: () => (
      <div className="h-[400px] animate-pulse bg-canvas-2 md:h-[500px]">
        <div className="flex h-full items-center justify-center">
          <div className="text-ink-2">Loading map...</div>
        </div>
      </div>
    )
  }
);

interface ContactPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params }: ContactPageProps) {
  return generatePageMetadata({
    page: "contact",
    locale: params.locale,
    path: `/${params.locale}/contact`,
  });
}

export default function ContactPage({ params }: ContactPageProps) {
  unstable_setRequestLocale(params.locale);
  return (
    <>
      <StructuredData page="contact" locale={params.locale} />
      <ContactHero />
      <div className="bg-canvas-2 py-16 md:py-24 lg:py-28">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
          {/* Two-column layout: form + info */}
          <div className="grid gap-5 md:gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            <div>
              <ContactInfo />
            </div>
          </div>
        </div>
      </div>
      <MapSection />
    </>
  );
}