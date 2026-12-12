"use client";

import { useTranslations } from "next-intl";
import { motion } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { useLocale } from "next-intl";

interface ServiceDetailProcessProps {
  serviceKey: "laserCutting" | "cncBending" | "flangingDishing" | "customFabrication";
}

// Service-specific process step keys mapping
const serviceProcessSteps: Record<string, string[]> = {
  laserCutting: ["design", "optimization", "cutting", "inspection", "delivery"],
  cncBending: ["design", "setup", "forming", "inspection"],
  flangingDishing: ["design", "dishing", "flanging", "finishing"],
  customFabrication: ["consultation", "design", "prototyping", "production", "qa", "delivery"],
};

export function ServiceDetailProcess({ serviceKey }: ServiceDetailProcessProps) {
  const t = useTranslations(`services-details.${serviceKey}`);
  const locale = useLocale();
  const isRTL = locale === "ar";

  // Check if process section exists
  let hasProcess = false;
  try {
    t("process.title");
    hasProcess = true;
  } catch {
    hasProcess = false;
  }

  // If no process section, don't render anything
  if (!hasProcess) {
    return null;
  }

  // Get service-specific process steps
  const availableSteps = serviceProcessSteps[serviceKey] || [];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.02,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: isRTL ? 20 : -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="bg-canvas py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <SectionHeading
          align="center"
          title={t("process.title")}
          subtitle={t("process.description")}
          className="mb-12"
        />

        <motion.ol
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05, margin: "120px" }}
          className="mx-auto max-w-4xl space-y-4"
        >
          {availableSteps.map((stepKey, index) => (
            <motion.li key={stepKey} variants={itemVariants}>
              <Card className="flex items-start gap-5 p-6">
                {/* Step number */}
                <span className="num flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-[8px] bg-steel text-lg font-bold text-white">
                  {index + 1}
                </span>

                {/* Step content */}
                <div className="flex-1 pt-0.5">
                  <h3 className="mb-1.5 text-lg font-bold text-ink">
                    {t(`process.steps.${stepKey}.title`)}
                  </h3>
                  <p className="leading-relaxed text-ink-2">
                    {t(`process.steps.${stepKey}.description`)}
                  </p>
                </div>
              </Card>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
