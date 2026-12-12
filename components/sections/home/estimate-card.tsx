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
import { cn } from "@/lib/utils";

// Aligned with Vercel Serverless Function's ~4.5 MB request body ceiling so
// uploads succeed reliably instead of failing at the platform edge with HTTP 413.
const MAX_SIZE = 4 * 1024 * 1024; // 4 MB per file
const MAX_TOTAL_SIZE = 4 * 1024 * 1024; // 4 MB total across all attached files
const MAX_FILES = 10;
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
  const tFields = useTranslations("contact.form.fields");
  const tBtn = useTranslations("common.buttons");
  const locale = useLocale();
  const { executeRecaptcha } = useGoogleReCaptcha();

  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, tFields("name.error")),
        email: z.string().email(tFields("email.error")),
        phone: z.string().min(6, tFields("phone.error")),
        note: z.string().optional(),
      }),
    [tFields],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EstimateFields>({ resolver: zodResolver(schema) });

  const addFiles = (incoming: FileList | null) => {
    setFileError("");
    setStatus("idle");
    if (!incoming || incoming.length === 0) return;

    const next = [...files];
    let err = "";
    for (const f of Array.from(incoming)) {
      if (next.length >= MAX_FILES) {
        err = t("tooManyFiles");
        break;
      }
      if (next.some((x) => x.name === f.name && x.size === f.size)) continue;
      const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
      if (!ALLOWED_EXT.includes(ext)) {
        err = t("fileType");
        continue;
      }
      if (f.size > MAX_SIZE) {
        err = t("fileTooLarge");
        continue;
      }
      const total = next.reduce((s, x) => s + x.size, 0) + f.size;
      if (total > MAX_TOTAL_SIZE) {
        err = t("totalTooLarge");
        continue;
      }
      next.push(f);
    }
    setFiles(next);
    if (err) setFileError(err);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    addFiles(e.target.files);
    e.target.value = "";
  };

  const removeFile = (index: number) => {
    setFileError("");
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const onInvalid = () => {
    if (files.length === 0) {
      setFileError(t("fileRequired"));
    }
  };

  const onSubmit = async (data: EstimateFields) => {
    if (files.length === 0) {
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
      files.forEach((f) => fd.append("files", f));

      const res = await fetch("/api/estimate", { method: "POST", body: fd });
      if (res.ok) {
        setStatus("success");
        reset();
        setFiles([]);
      } else if (res.status === 413) {
        setFileError(t("totalTooLarge"));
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
    "placeholder:text-ink-3 focus:border-steel focus:outline-none focus:ring-2 focus:ring-steel/30 " +
    "aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus:border-red-600 aria-[invalid=true]:focus:ring-red-600/20 transition-colors";
  const errorTextClass = "mt-1 text-xs font-medium text-red-600";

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
      <h2 className="mt-2 text-2xl font-extrabold text-ink">{t("title")}</h2>
      <p className="mt-1 text-ink-2">{t("subtitle")}</p>

      <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="mt-6 space-y-4" noValidate>
        {/* Upload dropzone — multiple files, add/remove */}
        <div>
          <input
            id="estimate-file"
            type="file"
            accept={ACCEPT}
            multiple
            onChange={onFileChange}
            className="sr-only"
          />
          {files.length < MAX_FILES ? (
            <label
              htmlFor="estimate-file"
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-7 text-center transition-colors",
                fileError
                  ? "border-red-500 bg-red-50/50 hover:border-red-600"
                  : "border-line-2 bg-canvas hover:border-steel hover:bg-steel-soft",
              )}
            >
              <UploadCloud className={cn("h-7 w-7", fileError ? "text-red-600" : "text-steel")} />
              <span className="font-bold text-ink">
                {files.length === 0 ? t("uploadTitle") : t("addMore")}
              </span>
              <span className="text-sm text-ink-3">{t("uploadHint")}</span>
            </label>
          ) : null}

          {files.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {files.map((f, i) => (
                <li
                  key={`${f.name}-${f.size}-${i}`}
                  className="flex items-center gap-3 rounded-lg border border-line-2 bg-canvas p-3"
                >
                  <FileCheck2 className="h-5 w-5 flex-shrink-0 text-ok" />
                  <span className="flex-1 truncate text-sm text-ink">{f.name}</span>
                  <span className="num text-xs text-ink-3">
                    {(f.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFile(i)}
                    aria-label={tBtn("close")}
                    className="text-ink-3 transition-colors hover:text-ink"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          {fileError ? <p role="alert" className={errorTextClass}>{fileError}</p> : null}
          <p className="mt-1.5 text-xs text-ink-3">{t("supported")}</p>
        </div>

        {/* Contact fields */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="estimate-name" className="mb-1.5 block text-sm font-medium text-ink">{t("name")}</label>
            <input
              id="estimate-name"
              {...register("name")}
              className={fieldClass}
              placeholder={t("namePlaceholder")}
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "estimate-name-error" : undefined}
            />
            {errors.name?.message ? (
              <p id="estimate-name-error" role="alert" className={errorTextClass}>
                {errors.name.message}
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor="estimate-phone" className="mb-1.5 block text-sm font-medium text-ink">{t("phone")}</label>
            <input
              id="estimate-phone"
              type="tel"
              dir="ltr"
              {...register("phone")}
              className={fieldClass}
              placeholder={t("phonePlaceholder")}
              aria-invalid={errors.phone ? "true" : undefined}
              aria-describedby={errors.phone ? "estimate-phone-error" : undefined}
            />
            {errors.phone?.message ? (
              <p id="estimate-phone-error" role="alert" className={errorTextClass}>
                {errors.phone.message}
              </p>
            ) : null}
          </div>
        </div>
        <div>
          <label htmlFor="estimate-email" className="mb-1.5 block text-sm font-medium text-ink">{t("email")}</label>
          <input
            id="estimate-email"
            type="email"
            dir="ltr"
            {...register("email")}
            className={fieldClass}
            placeholder={t("emailPlaceholder")}
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "estimate-email-error" : undefined}
          />
          {errors.email?.message ? (
            <p id="estimate-email-error" role="alert" className={errorTextClass}>
              {errors.email.message}
            </p>
          ) : null}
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
