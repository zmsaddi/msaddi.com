"use client";

import { useTranslations } from "next-intl";
import { motion } from "@/components/ui/motion";
import { Factory, Building2, Tractor, Truck, Cpu, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

export function IndustriesSection() {
  const t = useTranslations("services.industries");

  const industries = [
    { icon: Factory, name: t("list.0") },
    { icon: Building2, name: t("list.1") },
    { icon: Tractor, name: t("list.2") },
    { icon: Truck, name: t("list.3") },
    { icon: Cpu, name: t("list.4") },
    { icon: Zap, name: t("list.5") },
  ];

  return (
    <section className="bg-canvas py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
        >
          {t("title")}
        </motion.h2>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card interactive className="flex h-full flex-col items-center p-6 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-steel-soft">
                    <Icon className="h-7 w-7 text-steel" />
                  </div>
                  <h3 className="text-sm font-bold text-ink">{industry.name}</h3>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
