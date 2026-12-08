"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "@/components/ui/motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONTACT_PHONE, type ServiceCardData } from "./services-data";

interface ServiceCardProps {
  service: ServiceCardData;
  index?: number;
  priority?: boolean;
}

export function ServiceCard({ service, index = 0, priority = false }: ServiceCardProps) {
  const t = useTranslations("services.services");
  const tCta = useTranslations("services");
  const tCommon = useTranslations("common");
  const tWhats = useTranslations("common.whatsapp");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const title = t(service.titleKey);
  const href = `/${locale}/services/${service.slug}`;
  const waMessage = `${tWhats("message")} — ${title}`;
  const waUrl = `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(waMessage)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className={cn(
        "group flex flex-col overflow-hidden",
        "bg-surface-white rounded-md-xl border border-outline",
        "shadow-elevation-1 hover:shadow-elevation-3",
        "transition-shadow duration-300"
      )}
    >
      {/* Product image + spec chips */}
      <Link href={href} className="relative block aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt={title}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/45 via-transparent to-transparent" />
        <div className="absolute bottom-3 start-3 end-3 flex flex-wrap gap-1.5">
          {service.specs.map((spec) => (
            <span
              key={spec}
              className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-secondary backdrop-blur-sm latin-numerals"
            >
              {spec}
            </span>
          ))}
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-title-lg font-heading font-bold text-text-primary">
          <Link href={href} className="hover:text-primary transition-colors">
            {title}
          </Link>
        </h3>
        <p className="mt-2 mb-5 text-body-md text-text-secondary line-clamp-3">
          {t(service.descKey)}
        </p>

        <div className="mt-auto flex items-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex min-h-[48px] flex-1 items-center justify-center gap-2",
              "rounded-md-full bg-primary px-4 text-label-lg font-semibold text-white",
              "hover:bg-primary-hover transition-colors"
            )}
          >
            <MessageCircle className="h-5 w-5" />
            {tCta("cta.button")}
          </a>
          <Link
            href={href}
            className={cn(
              "group/btn inline-flex min-h-[48px] items-center justify-center gap-1.5",
              "rounded-md-full border border-outline px-4 text-label-lg font-semibold text-text-primary",
              "hover:border-primary hover:text-primary transition-colors"
            )}
          >
            {tCommon("buttons.learnMore")}
            <ArrowRight
              className={cn(
                "h-4 w-4 transition-transform",
                "group-hover/btn:translate-x-0.5",
                isRTL && "rotate-180 group-hover/btn:-translate-x-0.5"
              )}
            />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
