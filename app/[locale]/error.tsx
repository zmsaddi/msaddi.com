"use client";

import { useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import { buttonClassName } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("common");
  const locale = useLocale();

  useEffect(() => {
    console.error("Application Error:", {
      message: error.message,
      digest: error.digest,
      timestamp: new Date().toISOString(),
    });
  }, [error]);

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-canvas px-4 pb-20 pt-36">
      <Card className="w-full max-w-md p-8 text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-steel-soft text-steel">
            <AlertTriangle className="h-8 w-8" />
          </div>
        </div>

        <h1 className="mb-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {t("errors.title")}
        </h1>
        <p className="mb-6 text-ink-2">{t("errors.description")}</p>

        {process.env.NODE_ENV === "development" && (
          <details className="mb-6 rounded-[8px] bg-canvas-2 p-4 text-left text-sm">
            <summary className="mb-2 cursor-pointer font-bold text-steel">
              Error Details (Development Only)
            </summary>
            <pre className="num overflow-auto whitespace-pre-wrap text-xs text-ink-2">
              {error.message}
              {error.digest && `\n\nDigest: ${error.digest}`}
            </pre>
          </details>
        )}

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={reset} className={buttonClassName("primary", "md")}>
            <RefreshCw className="h-4 w-4" />
            {t("buttons.tryAgain")}
          </button>

          <Link href={`/${locale}`} className={cn(buttonClassName("ghost", "md"))}>
            <Home className="h-4 w-4" />
            {t("buttons.goHome")}
          </Link>
        </div>

        <p className="mt-6 text-sm text-ink-2">
          {t("errors.persist")}{" "}
          <Link href={`/${locale}/contact`} className="font-bold text-steel hover:underline">
            {t("nav.contact")}
          </Link>
        </p>
      </Card>
    </div>
  );
}
