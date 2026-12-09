"use client";

import { useTranslations } from "next-intl";
import { motion } from "@/components/ui/motion";
import { Target, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";

export function MissionVision() {
  const t = useTranslations("about");

  const blocks = [
    { icon: Target, title: t("mission.title"), description: t("mission.description") },
    { icon: Eye, title: t("vision.title"), description: t("vision.description") },
  ];

  return (
    <section className="bg-canvas py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t("intro.title")}</h2>
          <p className="mt-4 leading-relaxed text-ink-2">{t("intro.description")}</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {blocks.map((block, index) => {
            const Icon = block.icon;
            return (
              <motion.div
                key={block.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full p-8">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-steel">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-ink">{block.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-2">{block.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
