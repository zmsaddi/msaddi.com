"use client";

import { useState, useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { UploadCloud, FileCheck2, Loader2, X, CheckCircle2, AlertCircle } from "lucide-react";
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { envPublic } from "@/lib/env-public";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const MAX_SIZE = 20 * 1024 * 1024; // 20 MB — matches server validateFile() cap
const ACCEPT = ".dxf,.dwg,.step,.stp,.stl,.pdf";
const ALLOWED_EXT = ["dxf", "dwg", "step", "stp", "stl", "pdf"];

type EstimateFields = {
  name: string;
  email: string;
  phone: string;
  note?: string;
};

function EstimateCardContent() {
  const t = useTranslations("home.estimate");
  const tBtn = useTranslations("common.buttons");
  const locale = useLocale();
  const { executeRecaptcha } = useGoogleReCaptcha();

  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2),
        email: z.string().email(),
        phone: z.string().min(6),
        note: z.string().optional(),
      }),
    [],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EstimateFields>({ resolver: zodResolver(schema) });

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    setFileError("");
    if (!f) {
      setFile(null);
      return;
    }
    if (f.size > MAX_SIZE) {
      setFileError(t("fileTooLarge"));
      e.target.value = "";
      setFile(null);
      return;
    }
    const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ALLOWED_EXT.includes(ext)) {
      setFileError(t("fileType"));
      e.target.value = "";
      setFile(null);
      return;
    }
    setFile(f);
  };

  const onSubmit = async (data: EstimateFields) => {
    if (!file) {
      setFileError(t("fileRequired"));
      return;
    }
    if (!executeRecaptcha) return;

    setIsSubmitting(true);
    setStatus("idle");
    try {
      const token = await executeRecaptcha("estimate_request");
      const fd = new FormData();
      fd.append("name", data.name);
      fd.append("email", data.email);
      fd.append("phone", data.phone);
      fd.append("note", data.note ?? "");
      fd.append("recaptchaToken", token);
      fd.append("locale", locale);
      fd.append("file", file);

      const res = await fetch("/api/estimate", { method: "POST", body: fd });
      if (res.ok) {
        setStatus("success");
        reset();
        setFile(null);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass =
    "w-full min-h-[44px] rounded border border-line-2 bg-canvas px-3 py-2.5 text-ink " +
    "placeholder:text-ink-3 focus:border-steel focus:outline-none focus:ring-2 focus:ring-steel/30 transition-colors";

  if (status === "success") {
    return (
      <Card id="estimate" className="scroll-mt-28 p-8">
        <div className="flex flex-col items-center gap-3 py-6 text-center">
          <CheckCircle2 className="h-12 w-12 text-ok" />
          <h3 className="text-xl font-bold text-ink">{t("successTitle")}</h3>
          <p className="text-ink-2">{t("successDesc")}</p>
        </div>
      </Card>
    );
  }

  return (
    <Card id="estimate" className="scroll-mt-28 p-6 sm:p-8">
      <p className="eyebrow">{t("eyebrow")}</p>
      <h3 className="mt-2 text-2xl font-extrabold text-ink">{t("title")}</h3>
      <p className="mt-1 text-ink-2">{t("subtitle")}</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
        {/* Upload dropzone */}
        <div>
          {!file ? (
            <>
              <input
                id="estimate-file"
                type="file"
                accept={ACCEPT}
                onChange={onFileChange}
                className="sr-only"
              />
              <label
                htmlFor="estimate-file"
                className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-line-2 bg-canvas px-4 py-8 text-center transition-colors hover:border-steel hover:bg-steel-soft"
              >
                <UploadCloud className="h-7 w-7 text-steel" />
                <span className="font-bold text-ink">{t("uploadTitle")}</span>
                <span className="text-sm text-ink-3">{t("uploadHint")}</span>
              </label>
            </>
          ) : (
            <div className="flex items-center gap-3 rounded-lg border border-line-2 bg-canvas p-3">
              <FileCheck2 className="h-5 w-5 flex-shrink-0 text-ok" />
              <span className="flex-1 truncate text-sm text-ink">{file.name}</span>
              <span className="num text-xs text-ink-3">{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
              <button
                type="button"
                onClick={() => setFile(null)}
                aria-label={tBtn("close")}
                className="text-ink-3 transition-colors hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          )}
          {fileError ? <p role="alert" className="mt-1.5 text-sm text-red-600">{fileError}</p> : null}
          <p className="mt-1.5 text-xs text-ink-3">{t("supported")}</p>
        </div>

        {/* Contact fields */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="estimate-name" className="mb-1.5 block text-sm font-medium text-ink">{t("name")}</label>
            <input id="estimate-name" {...register("name")} className={fieldClass} placeholder={t("namePlaceholder")} aria-invalid={errors.name ? "true" : undefined} />
          </div>
          <div>
            <label htmlFor="estimate-phone" className="mb-1.5 block text-sm font-medium text-ink">{t("phone")}</label>
            <input id="estimate-phone" type="tel" dir="ltr" {...register("phone")} className={fieldClass} placeholder={t("phonePlaceholder")} aria-invalid={errors.phone ? "true" : undefined} />
          </div>
        </div>
        <div>
          <label htmlFor="estimate-email" className="mb-1.5 block text-sm font-medium text-ink">{t("email")}</label>
          <input id="estimate-email" type="email" dir="ltr" {...register("email")} className={fieldClass} placeholder={t("emailPlaceholder")} aria-invalid={errors.email ? "true" : undefined} />
        </div>
        <div>
          <label htmlFor="estimate-note" className="mb-1.5 block text-sm font-medium text-ink">{t("note")}</label>
          <textarea id="estimate-note" rows={2} {...register("note")} className={`${fieldClass} resize-none`} placeholder={t("notePlaceholder")} />
        </div>

        {status === "error" ? (
          <div role="alert" className="flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 px-3 py-2.5 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <span><strong className="font-bold">{t("errorTitle")}</strong> — {t("errorDesc")}</span>
          </div>
        ) : null}

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              {t("sending")}
            </>
          ) : (
            t("submit")
          )}
        </Button>

        <p className="text-xs leading-relaxed text-ink-3">{t("disclaimer")}</p>
      </form>
    </Card>
  );
}

export function EstimateCard() {
  return (
    <GoogleReCaptchaProvider reCaptchaKey={envPublic.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}>
      <EstimateCardContent />
    </GoogleReCaptchaProvider>
  );
}
