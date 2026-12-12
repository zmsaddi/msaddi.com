"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";

interface ServiceDetailGalleryProps {
  serviceKey: "laserCutting" | "cncBending" | "flangingDishing" | "customFabrication";
}

const SERVICE_GALLERIES: Record<ServiceDetailGalleryProps["serviceKey"], string[]> = {
  laserCutting: [
    "/images/hero-metal-workshop.jpg",
    "/images/blog/covers/laser-vs-plasma-vs-waterjet.webp",
    "/images/blog/covers/sheet-metal-cost-saving.webp",
  ],
  cncBending: [
    "/images/blog/covers/cnc-metal-bending-basics.webp",
    "/images/blog/covers/why-bent-parts-differ.webp",
    "/images/blog/covers/cad-to-real-sheet-metal.webp",
  ],
  flangingDishing: [
    "/images/demo/service-flanging-dishing-demo.webp",
    "/images/blog/covers/how-to-choose-stainless-steel.webp",
    "/images/blog/covers/welding-vs-bolts.webp",
  ],
  customFabrication: [
    "/images/blog/covers/cad-to-real-sheet-metal.webp",
    "/images/blog/covers/sheet-metal-inspection-checklist.webp",
    "/images/demo/service-cnc-bending-demo.webp",
  ],
};

export function ServiceDetailGallery({ serviceKey }: ServiceDetailGalleryProps) {
  const t = useTranslations(`services-details.${serviceKey}.gallery`);
  const images = SERVICE_GALLERIES[serviceKey];

  return (
    <section className="bg-canvas-2 py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12">
        <SectionHeading align="center" title={t("title")} className="mb-12" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {images.map((src, idx) => (
            <Card key={src} className="overflow-hidden">
              <div className="relative aspect-[16/10] w-full bg-steel">
                <Image
                  src={src}
                  alt={`${t("imageAlt")} — ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-[center_85%]"
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
