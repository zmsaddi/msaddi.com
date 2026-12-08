"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { motion } from "@/components/ui/motion";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { trackButtonClick } from "@/lib/gtag";
import { cn } from "@/lib/utils";
import { CONTACT_PHONE } from "@/components/sections/services/services-data";

export function HeroSection() {
  const t = useTranslations("home.hero");
  const tWhatsApp = useTranslations("common.whatsapp");
  const locale = useLocale();
  const isRTL = locale === "ar";

  // Prefilled WhatsApp message (falls back gracefully if key missing)
  const waMessage = encodeURIComponent(tWhatsApp("message"));
  const whatsappUrl = `https://wa.me/${CONTACT_PHONE}?text=${waMessage}`;

  // Compact headline trust stats (shown as a slim strip inside the card)
  const stats = [
    { valueKey: "stats.years", labelKey: "stats.yearsLabel" },
    { valueKey: "stats.projects", labelKey: "stats.projectsLabel" },
    { valueKey: "stats.satisfaction", labelKey: "stats.satisfactionLabel" },
  ];

  return (
    <section className="relative flex items-center overflow-hidden min-h-[88vh] sm:min-h-screen">
      {/* Industrial background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-metal-workshop.jpg"
          alt={t("imageAlt")}
          fill
          quality={70}
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/70 via-secondary/55 to-primary/55" />
      </div>

      {/* MOBILE-FIRST: tighter vertical rhythm, one focused glass card */}
      <div className="container-custom pt-28 sm:pt-32 lg:pt-40 pb-12 sm:pb-16 lg:pb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl bg-white/75 backdrop-blur-md rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl"
        >
          {/* Experience trust badge */}
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1.5 text-sm font-semibold mb-4 sm:mb-5">
            <Sparkles className="h-4 w-4 flex-shrink-0" />
            {t("stats.years")} {t("stats.yearsLabel")}
          </span>

          {/* Heading */}
          <h1 className="text-responsive-4xl font-heading font-bold text-text-primary mb-3 sm:mb-4">
            {t("title")}
            <span className="block text-accent mt-2">{t("subtitle")}</span>
          </h1>

          {/* Description */}
          <p className="text-responsive-base text-text-secondary mb-6 sm:mb-8 max-w-xl leading-relaxed">
            {t("description")}
          </p>

          {/* Dual CTA — primary quote + WhatsApp, stack on mobile */}
          <div className="flex flex-col sm:flex-row gap-3 mb-7 sm:mb-8">
            <Link
              href={`/${locale}/contact`}
              onClick={() => trackButtonClick("hero_cta_primary")}
              className="btn-fab-extended inline-flex items-center justify-center min-h-[52px] w-full sm:w-auto"
            >
              {t("cta1")}
              <ArrowRight className={cn("h-5 w-5", isRTL && "rotate-180")} />
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackButtonClick("hero_cta_whatsapp")}
              className="inline-flex items-center justify-center gap-2 min-h-[52px] w-full sm:w-auto rounded-full px-6 font-semibold text-green-700 bg-green-50 border border-green-500/40 hover:bg-green-100 transition-colors"
            >
              <MessageCircle className="h-5 w-5 flex-shrink-0" />
              {tWhatsApp("button")}
            </a>
          </div>

          {/* Compact stat strip (replaces the heavy second card on mobile) */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 border-t border-text-primary/10 pt-5">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-responsive-2xl font-bold text-accent latin-numerals leading-none">
                  {t(stat.valueKey)}
                </p>
                <p className="text-xs sm:text-sm text-text-secondary mt-1.5 leading-snug">
                  {t(stat.labelKey)}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
