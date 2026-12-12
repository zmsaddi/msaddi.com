"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "@/components/ui/motion";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { buttonClassName } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ServiceDetailCTAProps {
  serviceKey: "laserCutting" | "cncBending" | "flangingDishing" | "customFabrication";
}

export function ServiceDetailCTA({ serviceKey }: ServiceDetailCTAProps) {
  const t = useTranslations(`services-details.${serviceKey}.cta`);
  const tContact = useTranslations("contact.info");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <section className="grid-hairline bg-steel-dark py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-steel-light">{t("description")}</p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* Primary CTA */}
            <Link
              href={`/${locale}/contact`}
              className={cn(buttonClassName("steel", "lg"), "group bg-white text-ink hover:bg-steel-light")}
            >
              {t("button")}
              <ArrowRight
                className={cn(
                  "h-5 w-5 transition-transform group-hover:translate-x-0.5",
                  isRTL && "rotate-180 group-hover:-translate-x-0.5",
                )}
              />
            </Link>

            {/* Secondary contact options */}
            <div className="flex items-center gap-3">
              <a
                href={`tel:${tContact("phone").replace(/\s/g, "")}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/25 px-5 py-3 text-[15px] font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                aria-label={tContact("phone")}
              >
                <Phone className="h-4 w-4" />
                <span className="num hidden sm:inline" dir="ltr">
                  {tContact("phone")}
                </span>
              </a>

              <a
                href={`mailto:${tContact("email")}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/25 px-5 py-3 text-[15px] font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                aria-label={tContact("email")}
              >
                <Mail className="h-4 w-4" />
                <span className="hidden sm:inline" dir="ltr">
                  {tContact("email")}
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
