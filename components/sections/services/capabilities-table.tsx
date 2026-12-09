"use client";

import { useTranslations } from "next-intl";
import { motion } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

interface Material {
  name: string;
  max: string;
}

interface Spec {
  label: string;
  value: string;
}

export function CapabilitiesTable() {
  const t = useTranslations("services.capabilities");
  const materials = (t.raw("materials") as Material[]) || [];
  const specs = (t.raw("specs") as Spec[]) || [];

  return (
    <section className="py-16 lg:py-24 bg-surface">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-responsive-3xl font-heading font-bold text-text-primary mb-4">
            {t("title")}
          </h2>
          <p className="text-responsive-base text-text-secondary max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Materials × maximum laser cutting thickness */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={cn(
              "rounded-2xl overflow-hidden",
              "bg-surface-white border border-outline",
              "shadow-elevation-2"
            )}
          >
            <div className="grid grid-cols-2 gap-4 p-5 bg-primary/5 border-b border-divider">
              <div className="font-heading font-bold text-responsive-base text-text-primary">
                {t("materialHeader")}
              </div>
              <div className="font-heading font-bold text-responsive-base text-text-primary md:text-end">
                {t("thicknessHeader")}
              </div>
            </div>
            {materials.map((m, index) => (
              <div
                key={index}
                className={cn(
                  "grid grid-cols-2 gap-4 p-5",
                  index !== materials.length - 1 && "border-b border-divider",
                  "hover:bg-primary/5 transition-colors duration-300"
                )}
              >
                <div className="font-medium text-responsive-base text-text-primary">
                  {m.name}
                </div>
                <div className="text-responsive-base text-text-secondary md:text-end">
                  {m.max}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Key machine specifications */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            {specs.map((s, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={cn(
                  "p-6 rounded-xl text-center",
                  "bg-surface-white border border-outline",
                  "hover:border-primary/30 hover:shadow-elevation-2",
                  "transition-all duration-300"
                )}
              >
                <div className="font-heading font-bold text-2xl sm:text-3xl text-primary mb-1">
                  {s.value}
                </div>
                <div className="text-responsive-sm text-text-secondary">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-responsive-sm text-text-secondary text-center mt-6">
            {t("note")}
          </p>
        </div>
      </div>
    </section>
  );
}
