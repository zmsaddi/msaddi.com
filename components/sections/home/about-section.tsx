"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { motion } from "@/components/ui/motion";
import { CheckCircle2 } from "lucide-react";
import { buttonClassName } from "@/components/ui/button";

export function AboutSection() {
  const t = useTranslations("home.about");
  const locale = useLocale();

  const features = [
    t("features.quality"),
    t("features.technology"),
    t("features.team"),
    t("features.delivery"),
  ];

  return (
    <section className="bg-canvas py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05, margin: "80px" }}
            transition={{ duration: 0.45 }}
            className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-steel"
          >
            <Image
              src="/images/blog/covers/cad-to-real-sheet-metal.webp"
              alt={t("title")}
              fill
              quality={75}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[center_85%]"
            />
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05, margin: "80px" }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t("title")}</h2>
            <p className="mt-3 text-lg font-bold text-steel">{t("subtitle")}</p>
            <p className="mt-5 leading-relaxed text-ink-2">{t("description")}</p>

            <ul className="mt-8 space-y-3">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-steel" />
                  <span className="text-ink">{feature}</span>
                </li>
              ))}
            </ul>

            <Link href={`/${locale}/about`} className={buttonClassName("ghost", "md", "mt-8")}>
              {t("cta")}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
