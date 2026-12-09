"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "@/components/ui/motion";
import { MessageCircle } from "lucide-react";
import { CONTACT_PHONE } from "@/components/sections/services/services-data";
import { buttonClassName } from "@/components/ui/button";
import { PhotoBand } from "@/components/ui/photo-band";
import { StatBar } from "@/components/ui/stat-bar";
import { EstimateCard } from "@/components/sections/home/estimate-card";

export function HeroSection() {
  const t = useTranslations("home.hero");
  const tWhatsApp = useTranslations("common.whatsapp");
  const locale = useLocale();

  const whatsappUrl = `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(tWhatsApp("message"))}`;

  const stats = [
    { value: t("stats.years"), label: t("stats.yearsLabel") },
    { value: t("stats.cuttingArea"), label: t("stats.cuttingAreaLabel") },
    { value: t("stats.bendingForce"), label: t("stats.bendingForceLabel") },
    { value: t("stats.projects"), label: t("stats.projectsLabel") },
  ];

  return (
    <>
      <section className="bg-canvas pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-40">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Text side */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="eyebrow">
                <span className="num">{t("stats.years")}</span> · {t("stats.yearsLabel")}
              </p>
              <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-6xl">
                {t("title")}
                <span className="mt-3 block text-steel">{t("subtitle")}</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-2">{t("description")}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={`/${locale}#estimate`} className={buttonClassName("primary", "lg")}>
                  {t("cta1")}
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClassName("ghost", "lg")}
                >
                  <MessageCircle className="h-5 w-5" />
                  {tWhatsApp("button")}
                </a>
              </div>
            </motion.div>

            {/* Estimate card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <EstimateCard />
            </motion.div>
          </div>

          {/* Real workshop photo band */}
          <div className="mt-12 lg:mt-16">
            <PhotoBand src="/images/hero-metal-workshop.jpg" alt={t("imageAlt")} priority />
          </div>
        </div>
      </section>

      {/* Dark statistics band */}
      <section className="grid-hairline bg-steel-dark">
        <div className="mx-auto w-full max-w-[1400px] px-4 py-14 sm:px-6 md:px-8 lg:px-12">
          <StatBar items={stats} />
        </div>
      </section>
    </>
  );
}
