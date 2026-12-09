"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { buttonClassName } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const t = useTranslations("nav");
  const tCommon = useTranslations("common.accessibility");
  const locale = useLocale();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isRTL = locale === "ar";

  const navItems = [
    { href: `/${locale}`, label: t("home") },
    { href: `/${locale}/services`, label: t("services") },
    { href: `/${locale}/about`, label: t("about") },
    { href: `/${locale}/blog`, label: t("blog") },
    { href: `/${locale}/contact`, label: t("contact") },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 border-b transition-all duration-300",
        "backdrop-blur-md supports-[backdrop-filter]:bg-canvas/70",
        isScrolled
          ? "h-[52px] border-line bg-card/90 shadow-[0_1px_0_rgba(22,25,29,0.04),0_8px_24px_-16px_rgba(22,25,29,0.3)] sm:h-[60px] lg:h-[76px]"
          : "h-[56px] border-line/70 bg-canvas/80 sm:h-[64px] lg:h-[88px]",
      )}
    >
      <nav className="container-custom flex h-full items-center justify-between">
        {/* Logo */}
        <Link
          className={cn("flex items-center", isRTL ? "ml-4 lg:ml-6" : "mr-4 lg:mr-6")}
          href={`/${locale}`}
        >
          <div className="relative flex items-center justify-center py-4 lg:py-5">
            <Image
              src="/logo.png"
              alt={tCommon("companyLogo")}
              width={260}
              height={94}
              className={cn(
                "object-contain transition-all duration-300",
                isScrolled
                  ? "h-[36px] w-[100px] sm:h-[47px] sm:w-[130px] lg:h-[79px] lg:w-[220px]"
                  : "h-[40px] w-[110px] sm:h-[51px] sm:w-[140px] lg:h-[94px] lg:w-[260px]",
              )}
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  className={cn(
                    "rounded px-4 py-2.5 text-sm font-medium transition-colors duration-200",
                    pathname === item.href
                      ? "font-bold text-steel"
                      : "text-ink-2 hover:text-ink",
                  )}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link href={`/${locale}#estimate`} className={buttonClassName("primary", "md")}>
              {t("estimate")}
            </Link>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className={cn(
            "flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-3 lg:hidden",
            "text-ink transition-colors hover:bg-steel-soft",
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={tCommon("toggleMenu")}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed left-0 right-0 border-t border-line bg-card lg:hidden",
          "shadow-[0_16px_40px_-16px_rgba(22,25,29,0.3)] transition-all duration-200",
          isMobileMenuOpen
            ? cn(
                isScrolled ? "top-[52px] sm:top-[60px]" : "top-[56px] sm:top-[64px]",
                "visible opacity-100",
              )
            : cn(
                isScrolled ? "top-[44px] sm:top-[52px]" : "top-[48px] sm:top-[56px]",
                "invisible opacity-0",
              ),
        )}
      >
        <div className="px-4 py-4 sm:px-6">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  className={cn(
                    "flex min-h-[56px] items-center rounded-lg px-4 py-4 text-base font-medium transition-colors duration-200",
                    pathname === item.href
                      ? "bg-steel-soft font-bold text-steel"
                      : "text-ink-2 hover:bg-steel-soft hover:text-ink",
                  )}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href={`/${locale}#estimate`}
            className={buttonClassName("primary", "lg", "mt-4 w-full")}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {t("estimate")}
          </Link>

          <div className="mt-4 border-t border-line pt-4">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}
