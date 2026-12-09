"use client";

import { useTranslations } from "next-intl";
import { motion } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

/**
 * Redesign 2026-12 · "How it works" — the upload → nest/calculate → estimate
 * flow the owner wants front-and-centre, shown as numbered 01/02/03 steps.
 */
export function CapabilitiesSection() {
  const t = useTranslations("home.how");

  const steps = [
    { n: "01", title: t("step1.title"), desc: t("step1.desc") },
    { n: "02", title: t("step2.title"), desc: t("step2.desc") },
    { n: "03", title: t("step3.title"), desc: t("step3.desc") },
  ];

  return (
    <section className="bg-canvas-2 py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full p-7">
                <span className="num text-4xl font-semibold text-steel-light">{step.n}</span>
                <h3 className="mt-4 text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{step.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
