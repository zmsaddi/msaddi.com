"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "@/components/ui/motion";
import { ServiceCard } from "@/components/sections/services/service-card";
import { SERVICES } from "@/components/sections/services/services-data";
import { cn } from "@/lib/utils";

export function ServicesSection() {
  const t = useTranslations("home.services");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 lg:mb-12"
        >
          <h2 className="text-responsive-3xl font-heading font-bold mb-3">{t("title")}</h2>
          <p className="text-responsive-lg text-text-secondary max-w-2xl mx-auto">{t("subtitle")}</p>
        </motion.div>

        {/* Full catalog of services as product cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-7">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={`/${locale}/services`}
            className={cn(
              "group inline-flex min-h-[48px] items-center justify-center gap-2",
              "rounded-md-full border border-outline px-7 text-label-lg font-semibold text-text-primary",
              "hover:border-primary hover:text-primary transition-colors"
            )}
          >
            {t("learnMore")}
            <ArrowRight
              className={cn(
                "h-4 w-4 transition-transform",
                "group-hover:translate-x-0.5",
                isRTL && "rotate-180 group-hover:-translate-x-0.5"
              )}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
