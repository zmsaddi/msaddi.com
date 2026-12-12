"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { localeNames, type Locale } from "@/config/locales";

type LanguageOption = {
  code: Locale;
  label: string;
  shortLabel: string;
  dir: "ltr" | "rtl";
  flag?: string;
  alt?: string;
};

const mainLanguageOptions: LanguageOption[] = [
  {
    code: "ar",
    label: "العربية",
    shortLabel: "AR",
    dir: "rtl",
    flag: "/flags/sy.svg",
    alt: "Syria",
  },
  {
    code: "en",
    label: "English",
    shortLabel: "EN",
    dir: "ltr",
    flag: "/flags/uk.svg",
    alt: "United Kingdom",
  },
  {
    code: "tr",
    label: "Türkçe",
    shortLabel: "TR",
    dir: "ltr",
    flag: "/flags/tr.svg",
    alt: "Türkiye",
  },
];

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("common.accessibility");
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage: LanguageOption =
    mainLanguageOptions.find((lang) => lang.code === locale) ?? {
      code: locale,
      label: localeNames[locale] ?? locale.toUpperCase(),
      shortLabel: locale.toUpperCase(),
      dir: "ltr",
    };

  // Include active SEO locale in dropdown when viewing an SEO locale page so the
  // active state is always clear and represented.
  const visibleOptions: LanguageOption[] = mainLanguageOptions.some((l) => l.code === locale)
    ? mainLanguageOptions
    : [currentLanguage, ...mainLanguageOptions];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLanguageChange = (langCode: string) => {
    const segments = pathname.split("/");
    segments[1] = langCode;
    const newPath = segments.join("/") || `/${langCode}`;
    router.push(newPath);
    setIsOpen(false);
  };

  return (
    <div className={cn("relative", className)} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "inline-flex min-h-[40px] items-center gap-2 rounded border border-line-2 bg-card px-3 py-2",
          "text-sm font-medium text-ink transition-colors duration-150",
          "hover:border-steel hover:bg-canvas",
          "focus:outline-none focus:ring-2 focus:ring-steel/30",
        )}
        aria-label={t("selectLanguage")}
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        {currentLanguage.flag ? (
          <Image
            src={currentLanguage.flag}
            alt={currentLanguage.alt ?? currentLanguage.label}
            width={20}
            height={14}
            className="rounded-[2px]"
          />
        ) : (
          <Globe className="h-4 w-4 text-steel" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">{currentLanguage.label}</span>
        <span className="num text-xs font-semibold sm:hidden">{currentLanguage.shortLabel}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-ink-3 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label={t("selectLanguage")}
          className={cn(
            "absolute z-50 mt-2 w-48 rounded-[10px] border border-line-2 bg-card py-1.5",
            "shadow-[0_12px_32px_-12px_rgba(22,25,29,0.22)]",
            locale === "ar" ? "left-0" : "right-0",
          )}
        >
          <div className="border-b border-line px-3 py-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">
              {t("selectLanguage")}
            </p>
          </div>

          {visibleOptions.map((lang) => {
            const active = locale === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                role="menuitem"
                onClick={() => handleLanguageChange(lang.code)}
                dir={lang.dir}
                className={cn(
                  "flex w-full items-center gap-3 px-3 py-2.5 text-sm transition-colors duration-150",
                  active
                    ? "bg-steel-soft font-bold text-ink"
                    : "text-ink-2 hover:bg-canvas hover:text-ink",
                )}
              >
                {lang.flag ? (
                  <Image
                    src={lang.flag}
                    alt={lang.alt ?? lang.label}
                    width={22}
                    height={15}
                    className="flex-shrink-0 rounded-[2px] border border-line"
                  />
                ) : (
                  <Globe className="h-4 w-4 flex-shrink-0 text-steel" aria-hidden="true" />
                )}
                <span className="flex-1 text-start">{lang.label}</span>
                <span className="num text-xs uppercase text-ink-3">{lang.shortLabel}</span>
                {active && <Check className="h-4 w-4 flex-shrink-0 text-steel" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
