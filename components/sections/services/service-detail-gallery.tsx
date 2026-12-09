"use client";

import { useTranslations } from "next-intl";
import { motion } from "@/components/ui/motion";
import { PhotoBand } from "@/components/ui/photo-band";
import { SectionHeading } from "@/components/ui/section-heading";

interface ServiceDetailGalleryProps {
  serviceKey: "laserCutting" | "cncBending" | "flangingDishing" | "customFabrication";
}

export function ServiceDetailGallery({ serviceKey }: ServiceDetailGalleryProps) {
  const t = useTranslations(`services-details.${serviceKey}.gallery`);

  // Map service keys to demo image paths
  const serviceImages: Record<typeof serviceKey, string> = {
    laserCutting: "/images/demo/service-laser-cutting-demo.webp",
    cncBending: "/images/demo/service-cnc-bending-demo.webp",
    flangingDishing: "/images/demo/service-flanging-dishing-demo.webp",
    customFabrication: "/images/demo/service-custom-fabrication-demo.webp",
  };

  return (
    <section className="bg-canvas-2 py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <SectionHeading align="center" title={t("title")} className="mb-12" />

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-5xl"
        >
          <PhotoBand
            src={serviceImages[serviceKey]}
            alt={t("imageAlt")}
            caption={t("imageAlt")}
            aspectClassName="aspect-video"
          />
        </motion.div>
      </div>
    </section>
  );
}
