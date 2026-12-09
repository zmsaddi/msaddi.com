"use client";

import { useTranslations } from "next-intl";
import { motion } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatBar } from "@/components/ui/stat-bar";

export function ExpertiseSection() {
  const t = useTranslations("about.expertise");

  const stats = [
    { value: t("stats.years"), label: t("stats.yearsLabel") },
    { value: t("stats.projects"), label: t("stats.projectsLabel") },
    { value: t("stats.clients"), label: t("stats.clientsLabel") },
    { value: t("stats.team"), label: t("stats.teamLabel") },
  ];

  return (
    <section className="grid-hairline bg-steel-dark py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeading title={t("title")} subtitle={t("description")} align="center" onDark />
        </motion.div>

        <div className="mt-12">
          <StatBar items={stats} />
        </div>
      </div>
    </section>
  );
}
