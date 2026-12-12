"use client";

import { useTranslations } from "next-intl";
import { motion } from "@/components/ui/motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

interface ServiceDetailSpecsProps {
  serviceKey: "laserCutting" | "cncBending" | "flangingDishing" | "customFabrication";
}

export function ServiceDetailSpecs({ serviceKey }: ServiceDetailSpecsProps) {
  const t = useTranslations(`services-details.${serviceKey}.specs`);

  // Define spec configurations for each service type
  const specConfigs = {
    laserCutting: [
      { labelKey: "maxThickness", valueKey: "values.thickness" },
      { labelKey: "workArea", valueKey: "values.area" },
      { labelKey: "laserType", valueKey: "values.type" },
      { labelKey: "precision", valueKey: "values.precisionValue" },
      { labelKey: "materials", valueKey: "values.materialsList" },
    ],
    cncBending: [
      { labelKey: "bendingForce", valueKey: "values.force" },
      { labelKey: "workLength", valueKey: "values.length" },
      { labelKey: "maxThickness", valueKey: "values.thickness" },
      { labelKey: "precision", valueKey: "values.precisionValue" },
      { labelKey: "materials", valueKey: "values.materialsList" },
    ],
    flangingDishing: [
      { labelKey: "flangeAngle", valueKey: "values.angle" },
      { labelKey: "maxDiameter", valueKey: "values.diameter" },
      { labelKey: "thickness", valueKey: "values.thicknessValue" },
      { labelKey: "materials", valueKey: "values.materialsList" },
    ],
    customFabrication: [
      { labelKey: "services.cutting", isService: true },
      { labelKey: "services.bending", isService: true },
      { labelKey: "services.welding", isService: true },
      { labelKey: "services.finishing", isService: true },
      { labelKey: "services.assembly", isService: true },
    ],
  };

  const specs = specConfigs[serviceKey];
  const isCustomFab = serviceKey === "customFabrication";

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
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
      },
    },
  };

  return (
    <section className="bg-canvas-2 py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <SectionHeading align="center" title={t("title")} className="mb-12" />

        <div className="mx-auto max-w-4xl">
          {isCustomFab ? (
            // Custom Fabrication: list of services with checkmarks
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05, margin: "120px" }}
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              {specs.map((spec, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="flex items-center gap-3 p-5">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-steel-soft">
                      <Check className="h-4 w-4 text-steel" />
                    </span>
                    <span className="font-bold text-ink">{t(spec.labelKey)}</span>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            // Other services: key-value specifications table
            <Card className="overflow-hidden">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {specs.map((spec, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className={cn(
                      "grid grid-cols-1 gap-2 p-6 md:grid-cols-2 md:gap-4",
                      index !== specs.length - 1 && "border-b border-line",
                    )}
                  >
                    <div className="font-bold text-ink">{t(spec.labelKey)}</div>
                    <div
                      className={cn(
                        "text-ink-2 md:text-end",
                        // Mono/LTR only for numeric measurements — never the
                        // materials list, which is prose (Arabic names).
                        spec.labelKey !== "materials" && "num",
                      )}
                    >
                      {"valueKey" in spec && t(spec.valueKey)}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
