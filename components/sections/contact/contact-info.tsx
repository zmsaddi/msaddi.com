"use client";

import { useTranslations } from "next-intl";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { trackContactClick } from "@/lib/gtag";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export function ContactInfo() {
  const t = useTranslations("contact.info");
  const tHours = useTranslations("contact.hours");
  const tCommon = useTranslations("common.whatsapp");

  const contactItems = [
    {
      icon: Mail,
      label: t("items.email.label"),
      value: "info@msaddi.com",
      href: "mailto:info@msaddi.com",
      trackingType: "email" as const,
      mono: true,
    },
    {
      icon: Phone,
      label: t("items.phone.label"),
      value: "+963 944 244 604",
      href: "tel:+963944244604",
      trackingType: "phone" as const,
      mono: true,
    },
    {
      icon: MessageCircle,
      label: t("items.whatsapp.label"),
      value: "+963 944 244 604",
      href: `https://wa.me/963944244604?text=${encodeURIComponent(tCommon("message"))}`,
      trackingType: "whatsapp" as const,
      mono: true,
    },
    {
      icon: MapPin,
      label: t("items.address.label"),
      value: t("items.address.value"),
      href: "https://maps.app.goo.gl/fJug9ePVizwekFcJA",
      trackingType: null,
      mono: false,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Contact info */}
      <Card className="p-8">
        <h3 className="mb-6 text-xl font-bold text-ink">{t("title")}</h3>
        <div className="space-y-2">
          {contactItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                onClick={() => {
                  if (item.trackingType) {
                    trackContactClick(item.trackingType);
                  }
                }}
                className="flex items-start gap-4 rounded-[8px] p-3 transition-colors hover:bg-steel-soft"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[8px] bg-steel-soft">
                  <Icon className="h-5 w-5 text-steel" />
                </span>
                <div>
                  <p className="text-sm text-ink-3">{item.label}</p>
                  <p
                    className={cn("font-bold text-ink", item.mono && "num")}
                    dir={item.mono ? "ltr" : undefined}
                  >
                    {item.value}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </Card>

      {/* Business hours */}
      <Card className="p-8">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[8px] bg-steel-soft">
            <Clock className="h-5 w-5 text-steel" />
          </span>
          <h3 className="text-lg font-bold text-ink">{tHours("title")}</h3>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between gap-4">
            <span className="font-bold text-ink">{tHours("days.weekdays")}</span>
            <span className="num text-ink-2" dir="ltr">
              {tHours("times.weekdays")}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="font-bold text-ink">{tHours("days.weekend")}</span>
            <span className="text-ink-2">{tHours("times.weekend")}</span>
          </div>
        </div>
      </Card>

      {/* WhatsApp CTA */}
      <div className="grid-hairline rounded-[10px] bg-steel-dark p-6 text-center text-white">
        <MessageCircle className="mx-auto mb-3 h-10 w-10 text-steel-light" />
        <h4 className="mb-1 font-bold">{tCommon("label")}</h4>
        <p className="mb-4 text-sm text-steel-light">{tCommon("quickResponse")}</p>
        <a
          href={`https://wa.me/963944244604?text=${encodeURIComponent(tCommon("message"))}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackContactClick("whatsapp")}
          className="inline-flex min-h-[44px] items-center gap-2 rounded bg-white px-6 py-3 text-[15px] font-bold text-ink transition-colors hover:bg-steel-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          {tCommon("chatNow")}
        </a>
      </div>
    </div>
  );
}
