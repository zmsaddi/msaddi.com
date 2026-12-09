"use client";

import { useTranslations } from "next-intl";
import { motion } from "@/components/ui/motion";
import { PhotoBand } from "@/components/ui/photo-band";

interface ServiceDetailHeroProps {
  serviceKey: "laserCutting" | "cncBending" | "flangingDishing" | "customFabrication";
}

export function ServiceDetailHero({ serviceKey }: ServiceDetailHeroProps) {
  const t = useTranslations(`services-details.${serviceKey}.hero`);

  // Map service keys to demo image paths
  const serviceImages: Record<typeof serviceKey, string> = {
    laserCutting: "/images/demo/service-laser-cutting-demo.webp",
    cncBending: "/images/demo/service-cnc-bending-demo.webp",
    flangingDishing: "/images/demo/service-flanging-dishing-demo.webp",
    customFabrication: "/images/demo/service-custom-fabrication-demo.webp",
  };

  return (
    <section className="bg-canvas pb-12 pt-32 lg:pb-16">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-5 text-lg font-bold text-steel sm:text-xl">{t("subtitle")}</p>
          <p className="mt-4 leading-relaxed text-ink-2">{t("description")}</p>
        </motion.div>

        <div className="mt-12">
          <PhotoBand src={serviceImages[serviceKey]} alt={t("title")} priority />
        </div>
      </div>
    </section>
  );
}
