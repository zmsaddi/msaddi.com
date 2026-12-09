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
    <section className="bg-canvas-2 py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{t("title")}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink-2">{t("subtitle")}</p>
        </motion.div>

        <div className="mx-auto max-w-4xl">
          {/* Materials × maximum laser cutting thickness */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-xl border border-line bg-card shadow-[0_8px_24px_-12px_rgba(22,25,29,0.12)]"
          >
            <div className="grid grid-cols-2 gap-4 border-b border-line bg-steel-soft p-5">
              <div className="font-bold text-ink">{t("materialHeader")}</div>
              <div className="font-bold text-ink md:text-end">{t("thicknessHeader")}</div>
            </div>
            {materials.map((m, index) => (
              <div
                key={index}
                className={cn(
                  "grid grid-cols-2 gap-4 p-5 transition-colors duration-200 hover:bg-steel-soft",
                  index !== materials.length - 1 && "border-b border-line",
                )}
              >
                <div className="font-medium text-ink">{m.name}</div>
                <div className="num text-ink-2 md:text-end">{m.max}</div>
              </div>
            ))}
          </motion.div>

          {/* Key machine specifications */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {specs.map((s, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-xl border border-line bg-card p-6 text-center transition-colors duration-200 hover:border-line-2"
              >
                <div className="num mb-1 text-2xl font-semibold text-steel sm:text-3xl">{s.value}</div>
                <div className="text-sm text-ink-2">{s.label}</div>
              </motion.div>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-ink-3">{t("note")}</p>
        </div>
      </div>
    </section>
  );
}
