"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "@/components/ui/motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { buttonClassName } from "@/components/ui/button";
import { CONTACT_PHONE, type ServiceCardData } from "./services-data";

interface ServiceCardProps {
  service: ServiceCardData;
  index?: number;
  priority?: boolean;
}

export function ServiceCard({ service, index = 0, priority = false }: ServiceCardProps) {
  const t = useTranslations("services.services");
  const tChips = useTranslations("services.chips");
  const tCta = useTranslations("services");
  const tCommon = useTranslations("common");
  const tWhats = useTranslations("common.whatsapp");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const title = t(service.titleKey);
  const href = `/${locale}/services/${service.slug}`;
  const waUrl = `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(`${tWhats("message")} — ${title}`)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
    >
      <Card interactive className="group flex h-full flex-col overflow-hidden">
        {/* Product image + spec chips */}
        <Link href={href} className="relative block aspect-[16/10] overflow-hidden bg-steel">
          <Image
            src={service.image}
            alt={title}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-3 top-3 flex flex-wrap gap-1.5">
            {service.specs.map((spec) => {
              const text = spec.kind === "num" ? spec.value : tChips(spec.key);
              return (
                <span
                  key={spec.kind === "num" ? spec.value : spec.key}
                  className={cn(
                    "rounded bg-white/90 px-2 py-1 text-[11px] font-semibold text-ink backdrop-blur-sm",
                    spec.kind === "num" && "num",
                  )}
                >
                  {text}
                </span>
              );
            })}
          </div>
        </Link>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink">
            <Link href={href} className="transition-colors hover:text-steel">
              {title}
            </Link>
          </h2>
          <p className="mb-5 mt-2 text-ink-2 line-clamp-3">{t(service.descKey)}</p>

          <div className="mt-auto flex items-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClassName("steel", "md", "flex-1")}
            >
              <MessageCircle className="h-5 w-5" />
              {tCta("cta.button")}
            </a>
            <Link href={href} className={cn(buttonClassName("ghost", "md"), "group/btn")}>
              {tCommon("buttons.learnMore")}
              <ArrowRight
                className={cn(
                  "h-4 w-4 transition-transform group-hover/btn:translate-x-0.5",
                  isRTL && "rotate-180 group-hover/btn:-translate-x-0.5",
                )}
              />
            </Link>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
