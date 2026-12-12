"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { buttonClassName } from "@/components/ui/button";
import { SERVICES } from "@/components/sections/services/services-data";
import { cn } from "@/lib/utils";

export function ServicesSection() {
  const t = useTranslations("home.services");
  const tSvc = useTranslations("services.services");
  const tChips = useTranslations("services.chips");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <section className="bg-canvas py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} align="center" />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-7">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Link href={`/${locale}/services/${service.slug}`} className="group block h-full">
                <Card interactive className="flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-video overflow-hidden bg-steel">
                    <Image
                      src={service.image}
                      alt={tSvc(service.titleKey)}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold text-ink">{tSvc(service.titleKey)}</h3>
                    <p className="mt-2 flex-1 leading-relaxed text-ink-2 line-clamp-3">
                      {tSvc(service.descKey)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.specs.map((spec) => {
                        const text = spec.kind === "num" ? spec.value : tChips(spec.key);
                        return (
                          <span
                            key={spec.kind === "num" ? spec.value : spec.key}
                            className={cn(
                              "rounded border border-line bg-steel-soft px-2 py-1 text-xs font-semibold text-steel",
                              spec.kind === "num" && "num",
                            )}
                          >
                            {text}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href={`/${locale}/services`} className={cn(buttonClassName("ghost", "md"), "group")}>
            {t("learnMore")}
            <ArrowRight
              className={cn(
                "h-4 w-4 transition-transform group-hover:translate-x-0.5",
                isRTL && "rotate-180 group-hover:-translate-x-0.5",
              )}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
