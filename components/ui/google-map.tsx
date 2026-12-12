"use client";

import { useTranslations, useLocale } from "next-intl";
import { MapPin, Building2, ArrowLeftRight, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { buttonClassName } from "@/components/ui/button";

interface GoogleMapProps {
  className?: string;
}

export function GoogleMap({ className }: GoogleMapProps) {
  const t = useTranslations("contact");
  const locale = useLocale();

  const mapUrl = "https://maps.app.goo.gl/fJug9ePVizwekFcJA";
  const embedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d804.3539281240228!2d37.169536930357005!3d36.253685079751314!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x152ff96f2f51de0f%3A0x261c0cb1b2431c52!2z2YXYpNiz2LPYqSDZhdiz2K_Zig!5e0!3m2!1s${encodeURIComponent(locale)}!2ssy!4v1762063927618!5m2!1s${encodeURIComponent(locale)}!2ssy`;

  return (
    <div className={className}>
      <Card className="overflow-hidden">
        {/* Map Header */}
        <div className="border-b border-line bg-canvas-2 px-6 py-4">
          <h2 className="text-lg font-bold text-ink">{t("map.title")}</h2>
          <p className="mt-1 text-sm text-ink-2">{t("map.address")}</p>
        </div>

        {/* Google Maps Iframe — muted architectural steel tone */}
        <div className="relative h-[420px] w-full bg-canvas-2">
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full grayscale-[70%] contrast-[1.03]"
            title={t("accessibility.mapTitle")}
          />
        </div>

        {/* Map Footer with Directions Button */}
        <div className="border-t border-line bg-canvas-2 px-6 py-4">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-center sm:text-start">
              <p className="text-sm font-bold text-ink">{t("map.companyName")}</p>
              <p className="mt-0.5 text-xs text-ink-2">{t("map.address")}</p>
            </div>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClassName("steel", "md")}
            >
              <MapPin className="h-4 w-4" />
              {t("map.getDirections")}
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          </div>
        </div>
      </Card>

      {/* Location Info Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-steel-soft text-steel">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-ink-3">{t("map.location")}</p>
              <p className="text-sm font-bold text-ink">{t("map.alShaqeef")}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-steel-soft text-steel">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-ink-3">{t("map.zoneType")}</p>
              <p className="text-sm font-bold text-ink">{t("map.industrialArea")}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-steel-soft text-steel">
              <ArrowLeftRight className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-ink-3">{t("map.transportation")}</p>
              <p className="text-sm font-bold text-ink">{t("map.easyAccess")}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
