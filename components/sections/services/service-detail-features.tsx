"use client";

import { useTranslations } from "next-intl";
import { motion } from "@/components/ui/motion";
import { Zap, Gauge, Settings, Package } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

interface ServiceDetailFeaturesProps {
  serviceKey: "laserCutting" | "cncBending" | "flangingDishing" | "customFabrication";
}

// Icon mapping for features - can be customized per service
const featureIcons = {
  precision: Zap,
  capacity: Gauge,
  speed: Gauge,
  materials: Package,
  automation: Settings,
  flexibility: Settings,
  flanging: Zap,
  dishing: Zap,
  quality: Gauge,
  custom: Settings,
  design: Settings,
  manufacturing: Package,
  delivery: Gauge,
};

// Service-specific feature keys mapping
const serviceFeatureKeys: Record<string, string[]> = {
  laserCutting: ["precision", "capacity", "speed", "materials"],
  cncBending: ["precision", "capacity", "automation", "flexibility"],
  flangingDishing: ["flanging", "dishing", "quality", "custom"],
  customFabrication: ["design", "manufacturing", "quality", "delivery"],
};

export function ServiceDetailFeatures({ serviceKey }: ServiceDetailFeaturesProps) {
  const t = useTranslations(`services-details.${serviceKey}.features`);

  // Get service-specific feature keys
  const featureKeys = serviceFeatureKeys[serviceKey] || [];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.02,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="bg-canvas py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <SectionHeading align="center" title={t("title")} className="mb-12" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05, margin: "120px" }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {featureKeys.map((featureKey) => {
            const IconComponent = featureIcons[featureKey as keyof typeof featureIcons] || Package;

            return (
              <motion.div key={featureKey} variants={itemVariants}>
                <Card interactive className="h-full p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[8px] bg-steel-soft">
                    <IconComponent className="h-6 w-6 text-steel" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-ink">
                    {t(`items.${featureKey}.title`)}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-2">
                    {t(`items.${featureKey}.description`)}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
