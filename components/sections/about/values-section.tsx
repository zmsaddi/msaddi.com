"use client";

import { useTranslations } from "next-intl";
import { motion } from "@/components/ui/motion";
import { Award, Lightbulb, Shield, HardHat } from "lucide-react";
import { Card } from "@/components/ui/card";

export function ValuesSection() {
  const t = useTranslations("about.values");

  const values = [
    { icon: Award, title: t("items.quality.title"), description: t("items.quality.description") },
    { icon: Lightbulb, title: t("items.innovation.title"), description: t("items.innovation.description") },
    { icon: Shield, title: t("items.integrity.title"), description: t("items.integrity.description") },
    { icon: HardHat, title: t("items.safety.title"), description: t("items.safety.description") },
  ];

  return (
    <section className="bg-canvas py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05, margin: "120px" }}
          className="mb-12 text-center text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
        >
          {t("title")}
        </motion.h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05, margin: "120px" }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <Card interactive className="h-full p-8">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-steel">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-ink">{value.title}</h3>
                  <p className="text-ink-2">{value.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
