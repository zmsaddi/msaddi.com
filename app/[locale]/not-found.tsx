"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Home } from "lucide-react";
import { Card } from "@/components/ui/card";
import { buttonClassName } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function LocaleNotFound() {
  const locale = useLocale();
  const t = useTranslations("common.notFound");
  const isRTL = locale === "ar";

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-canvas px-4 pb-20 pt-36">
      <Card className="w-full max-w-lg p-8 text-center sm:p-10">
        <p className="eyebrow justify-center">{t("eyebrow")}</p>
        <p className="num mt-3 text-6xl font-semibold tracking-tight text-steel">404</p>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {t("title")}
        </h1>
        <p className="mt-3 leading-relaxed text-ink-2">{t("description")}</p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={`/${locale}`} className={buttonClassName("primary", "md")}>
            <Home className="h-4 w-4" />
            {t("backHome")}
          </Link>
          <Link
            href={`/${locale}/services`}
            className={cn(buttonClassName("ghost", "md"), "group")}
          >
            {t("viewServices")}
            <ArrowRight
              className={cn(
                "h-4 w-4 transition-transform group-hover:translate-x-0.5",
                isRTL && "rotate-180 group-hover:-translate-x-0.5",
              )}
            />
          </Link>
        </div>
      </Card>
    </section>
  );
}
