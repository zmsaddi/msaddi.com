"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "@/components/ui/motion";
import { ArrowRight } from "lucide-react";
import { buttonClassName } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CTASection() {
  const t = useTranslations("home.cta");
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
          <p className="mt-4 text-lg leading-relaxed text-steel-light">{t("subtitle")}</p>
          <div className="mt-8 flex justify-center">
            <Link
              href={`/${locale}#estimate`}
              className={cn(
                buttonClassName("steel", "lg"),
                "group bg-white text-ink hover:bg-steel-light",
              )}
            >
              {t("button")}
              <ArrowRight
                className={cn(
                  "h-5 w-5 transition-transform group-hover:translate-x-0.5",
                  isRTL && "rotate-180 group-hover:-translate-x-0.5",
                )}
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
