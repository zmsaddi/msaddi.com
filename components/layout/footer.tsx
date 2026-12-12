"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common.accessibility");
  const tContact = useTranslations("contact.info");
  const tHours = useTranslations("contact.hours");
  const locale = useLocale();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: `/${locale}`, label: tNav("home") },
    { href: `/${locale}/services`, label: tNav("services") },
    { href: `/${locale}/about`, label: tNav("about") },
    { href: `/${locale}/blog`, label: tNav("blog") },
    { href: `/${locale}/contact`, label: tNav("contact") },
  ];

  return (
    <footer className="border-t border-line bg-canvas-2">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-16 sm:px-6 md:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-5">
            <Link href={`/${locale}`} className="inline-block transition-opacity hover:opacity-80">
              <Image
                src="/logo.png"
                alt={tCommon("companyLogo")}
                width={160}
                height={58}
                className="h-[58px] w-[160px] object-contain"
              />
            </Link>
            <p className="leading-relaxed text-ink-2">{t("companyDescription")}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="mb-6 text-lg font-bold text-ink">{t("quickLinks")}</h2>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center py-1.5 text-ink-2 transition-colors duration-200 hover:text-steel"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="mb-6 text-lg font-bold text-ink">{t("contactInfo")}</h2>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 text-steel" />
                <a
                  href={`mailto:${tContact("items.email.value")}`}
                  className="text-ink-2 transition-colors duration-200 hover:text-steel"
                  dir="ltr"
                >
                  {tContact("items.email.value")}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0 text-steel" />
                <a
                  href={`tel:${tContact("items.phone.value").replace(/\s/g, "")}`}
                  className="num text-ink-2 transition-colors duration-200 hover:text-steel"
                  dir="ltr"
                >
                  {tContact("items.phone.value")}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-steel" />
                <a
                  href="https://maps.app.goo.gl/fJug9ePVizwekFcJA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-2 transition-colors duration-200 hover:text-steel"
                >
                  {t("location")}
                </a>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h2 className="mb-6 text-lg font-bold text-ink">{t("businessHours")}</h2>
            <div className="flex gap-3">
              <Clock className="mt-0.5 h-5 w-5 flex-shrink-0 text-steel" />
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="text-ink-2">{tHours("days.weekdays")}</dt>
                  <dd className="mt-0.5 font-medium text-ink">{tHours("times.weekdays")}</dd>
                </div>
                <div>
                  <dt className="text-ink-2">{tHours("days.weekend")}</dt>
                  <dd className="mt-0.5 font-medium text-ink">{tHours("times.weekend")}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Bottom Bar — copyright + developer (owner's required line) */}
        <div className="mt-12 border-t border-line pt-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-ink-2">
              © <span className="num" dir="ltr">{currentYear}</span> {t("copyright")}
              <span className="px-2 text-ink-3" aria-hidden="true">·</span>
              {t("developer")}
            </p>
            <div className="flex gap-6">
              <Link
                href={`/${locale}/privacy`}
                className="text-sm text-ink-2 transition-colors duration-200 hover:text-steel"
              >
                {t("privacyPolicy")}
              </Link>
              <Link
                href={`/${locale}/terms`}
                className="text-sm text-ink-2 transition-colors duration-200 hover:text-steel"
              >
                {t("termsOfService")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
