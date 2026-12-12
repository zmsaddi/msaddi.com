"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { cn } from "@/lib/utils";

export function WhatsAppButton() {
  const tWhatsApp = useTranslations("common.whatsapp");
  const tAccessibility = useTranslations("common.accessibility");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 400);
    return () => clearTimeout(timer);
  }, []);

  const phoneNumber = "963944244604";
  const message = tWhatsApp("message");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className={cn(
        "fixed bottom-5 z-30 transition-all duration-300",
        isRTL ? "left-5" : "right-5",
        isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={tAccessibility("contactWhatsApp")}
        className={cn(
          "group relative flex h-12 w-12 items-center justify-center rounded-full",
          "border border-white/15 bg-steel-dark text-white",
          "shadow-[0_8px_24px_-8px_rgba(22,25,29,0.45)]",
          "transition-colors duration-200 hover:bg-ink",
          "focus:outline-none focus:ring-2 focus:ring-steel focus:ring-offset-2 focus:ring-offset-canvas",
        )}
      >
        <svg
          className="h-5 w-5 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>

        <span
          className={cn(
            "pointer-events-none absolute hidden whitespace-nowrap rounded bg-ink px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow transition-opacity duration-150 lg:block lg:group-hover:opacity-100",
            isRTL ? "left-full ml-3" : "right-full mr-3",
          )}
        >
          {tWhatsApp("label")}
        </span>
      </a>
    </div>
  );
}
