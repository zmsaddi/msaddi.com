"use client";

import { useTranslations } from "next-intl";
import { motion } from "@/components/ui/motion";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function Timeline() {
  const t = useTranslations("about.timeline");

  const milestones = [
    { year: t("milestones.0.year"), title: t("milestones.0.title"), description: t("milestones.0.description") },
    { year: t("milestones.1.year"), title: t("milestones.1.title"), description: t("milestones.1.description") },
    { year: t("milestones.2.year"), title: t("milestones.2.title"), description: t("milestones.2.description") },
    { year: t("milestones.3.year"), title: t("milestones.3.title"), description: t("milestones.3.description") },
    { year: t("milestones.4.year"), title: t("milestones.4.title"), description: t("milestones.4.description") },
  ];

  return (
    <section className="bg-canvas-2 py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05, margin: "120px" }}
          className="mb-12 text-center text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
        >
          {t("title")}
        </motion.h2>

        <div className="mx-auto max-w-4xl">
          <div className="relative">
            {/* Timeline line */}
            <div
              className={cn(
                "absolute h-full w-0.5 bg-line-2",
                "ltr:left-8 rtl:right-8 md:left-1/2 md:right-auto md:-translate-x-px",
              )}
            />

            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05, margin: "120px" }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={`relative mb-12 flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div
                  className={cn(
                    "flex-1",
                    index % 2 === 0
                      ? "md:pr-12 md:text-right md:rtl:pl-12 md:rtl:pr-0 md:rtl:text-left"
                      : "md:pl-12 md:rtl:pl-0 md:rtl:pr-12",
                  )}
                >
                  <div className="ltr:ml-20 rtl:mr-20 md:ltr:ml-0 md:rtl:mr-0">
                    <Card className="p-6">
                      <span className="num text-2xl font-semibold text-steel">{milestone.year}</span>
                      <h3 className="mb-2 mt-2 text-xl font-bold text-ink">{milestone.title}</h3>
                      <p className="text-ink-2">{milestone.description}</p>
                    </Card>
                  </div>
                </div>

                {/* Center dot */}
                <div
                  className={cn(
                    "absolute flex -translate-x-1/2 items-center justify-center",
                    "ltr:left-8 rtl:right-8 md:left-1/2 md:right-auto",
                  )}
                >
                  <div className="h-4 w-4 rounded-full border-2 border-canvas-2 bg-steel" />
                </div>

                <div className="hidden flex-1 md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
