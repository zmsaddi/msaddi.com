"use client";

import { useState, useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "@/components/ui/motion";
import { Send, Loader2, Paperclip, X } from "lucide-react";
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { envPublic } from "@/lib/env-public";
import { trackFormSubmission, trackQuoteRequest } from "@/lib/gtag";
import { cn } from "@/lib/utils";
import { buttonClassName } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Shared field styling for the redesign — hairline border, steel focus ring.
const inputClass =
  "w-full rounded-[8px] border border-line-2 bg-card px-4 py-3 text-ink placeholder:text-ink-3 transition-colors focus:border-steel focus:outline-none focus:ring-2 focus:ring-steel/25 aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus:border-red-600 aria-[invalid=true]:focus:ring-red-600/20";
const labelClass = "mb-2 block text-sm font-bold text-ink";
const fieldErrorClass = "mt-1 text-sm text-red-600";

// Aligned with Vercel Serverless Function's ~4.5 MB request body ceiling.
const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4 MB per file
const MAX_TOTAL_SIZE = 4 * 1024 * 1024; // 4 MB across all files
const MAX_FILES = 10;

type FormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

function ContactFormContent() {
  const t = useTranslations("contact.form");
  const locale = useLocale();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string>("");
  const { executeRecaptcha} = useGoogleReCaptcha();

  // Build the validation schema with localized messages so field errors
  // are shown in the active language, not hardcoded English.
  const formSchema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, t("fields.name.error")),
        email: z.string().email(t("fields.email.error")),
        phone: z.string().min(10, t("fields.phone.error")),
        subject: z.string().min(3, t("fields.subject.error")),
        message: z.string().min(20, t("fields.message.error")),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const isAllowed = (file: File) => {
    // Validate file type - accept all common engineering and document files
    const allowedTypes = [
      // Images
      'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/bmp', 'image/tiff', 'image/svg+xml',
      // Documents
      'application/pdf',
      'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // DOC, DOCX
      'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // XLS, XLSX
      'text/csv', 'application/vnd.ms-excel', // CSV
      // Compressed files
      'application/zip', 'application/x-zip-compressed',
      'application/x-rar-compressed', 'application/vnd.rar',
      'application/x-7z-compressed',
      // Text files
      'text/plain',
      // CAD files - AutoCAD
      'application/dxf', 'image/vnd.dxf', 'image/x-dxf',
      'application/dwg', 'image/vnd.dwg', 'application/acad',
      // CAD files - SolidWorks
      'application/sldprt', 'application/vnd.solidworks.part',
      'application/sldasm', 'application/vnd.solidworks.assembly',
      'application/slddrw', 'application/vnd.solidworks.drawing',
      // CAD files - Inventor
      'application/vnd.autodesk.inventor.part',
      'application/vnd.autodesk.inventor.assembly',
      'application/vnd.autodesk.inventor.drawing',
      // CAD files - STEP/IGES
      'application/step', 'application/stp',
      'application/iges', 'application/igs',
      // CAD files - 3D formats
      'model/stl', 'application/sla', 'application/vnd.ms-pki.stl',
      'application/x-step', 'application/x-iges',
    ];

    // Also check file extension for CAD files (since MIME types vary)
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    const allowedExtensions = [
      'jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'tiff', 'svg',
      'pdf', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'txt',
      'zip', 'rar', '7z',
      'dwg', 'dxf', 'dwf',
      'sldprt', 'sldasm', 'slddrw',
      'ipt', 'iam', 'idw',
      'step', 'stp', 'iges', 'igs',
      'stl', 'x_t', 'x_b', 'sat'
    ];

    return allowedTypes.includes(file.type) || allowedExtensions.includes(fileExtension || '');
  };

  const addFiles = (incoming: FileList | null) => {
    setFileError("");
    setSubmitStatus("idle");
    if (!incoming || incoming.length === 0) return;

    const next = [...attachedFiles];
    let err = "";
    for (const file of Array.from(incoming)) {
      if (next.length >= MAX_FILES) {
        err = t("attachment.errorTooMany");
        break;
      }
      if (next.some((x) => x.name === file.name && x.size === file.size)) continue;
      if (file.size > MAX_FILE_SIZE) {
        err = t("attachment.errorSize");
        continue;
      }
      if (!isAllowed(file)) {
        err = t("attachment.errorType");
        continue;
      }
      const total = next.reduce((s, x) => s + x.size, 0) + file.size;
      if (total > MAX_TOTAL_SIZE) {
        err = t("attachment.errorTotalSize");
        continue;
      }
      next.push(file);
    }
    setAttachedFiles(next);
    if (err) setFileError(err);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    addFiles(e.target.files);
    e.target.value = ""; // allow re-picking the same file after removal
  };

  const removeFile = (index: number) => {
    setFileError("");
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: FormData) => {
    if (!executeRecaptcha) {
      console.error("reCAPTCHA not ready");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const token = await executeRecaptcha("contact_form");

      // Use FormData to support file uploads
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('email', data.email);
      formData.append('phone', data.phone);
      formData.append('subject', data.subject);
      formData.append('message', data.message);
      formData.append('recaptchaToken', token);
      formData.append('locale', locale);

      attachedFiles.forEach((file) => formData.append('attachments', file));

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setSubmitStatus("success");
        reset();
        setAttachedFiles([]);
        // Track successful form submission
        trackFormSubmission("contact", true);
        trackQuoteRequest(data.subject);
      } else {
        setSubmitStatus("error");
        // Track failed form submission
        trackFormSubmission("contact", false);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="p-8">
      <h2 className="mb-2 text-2xl font-bold text-ink">{t("title")}</h2>
      <p className="mb-6 leading-relaxed text-ink-2">{t("subtitle")}</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="contact-name" className={labelClass}>{t("fields.name.label")}</label>
            <input
              {...register("name")}
              id="contact-name"
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={inputClass}
              placeholder={t("fields.name.placeholder")}
            />
            {errors.name && (
              <p id="contact-name-error" role="alert" className={fieldErrorClass}>{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className={labelClass}>{t("fields.email.label")}</label>
            <input
              {...register("email")}
              id="contact-email"
              type="email"
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={inputClass}
              placeholder={t("fields.email.placeholder")}
            />
            {errors.email && (
              <p id="contact-email-error" role="alert" className={fieldErrorClass}>{errors.email.message}</p>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="contact-phone" className={labelClass}>{t("fields.phone.label")}</label>
            <input
              {...register("phone")}
              id="contact-phone"
              type="tel"
              dir="ltr"
              aria-invalid={errors.phone ? "true" : undefined}
              aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              className={cn(inputClass, "num text-start")}
              placeholder={t("fields.phone.placeholder")}
            />
            {errors.phone && (
              <p id="contact-phone-error" role="alert" className={fieldErrorClass}>{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-subject" className={labelClass}>{t("fields.subject.label")}</label>
            <input
              {...register("subject")}
              id="contact-subject"
              aria-invalid={errors.subject ? "true" : undefined}
              aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              className={inputClass}
              placeholder={t("fields.subject.placeholder")}
            />
            {errors.subject && (
              <p id="contact-subject-error" role="alert" className={fieldErrorClass}>{errors.subject.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClass}>{t("fields.message.label")}</label>
          <textarea
            {...register("message")}
            id="contact-message"
            rows={5}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={cn(inputClass, "resize-none")}
            placeholder={t("fields.message.placeholder")}
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className={fieldErrorClass}>{errors.message.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass}>
            <Paperclip className="mr-1 inline h-4 w-4" />
            {t("attachment.label")}
          </label>
          <div className="space-y-2">
            <input
              type="file"
              id="file-upload"
              multiple
              onChange={handleFileChange}
              className="hidden"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.jpg,.jpeg,.png,.gif,.webp,.bmp,.tiff,.svg,.zip,.rar,.7z,.txt,.dwg,.dxf,.dwf,.sldprt,.sldasm,.slddrw,.ipt,.iam,.idw,.step,.stp,.iges,.igs,.stl,.x_t,.x_b,.sat"
            />
            {attachedFiles.length < MAX_FILES ? (
              <label
                htmlFor="file-upload"
                className="flex cursor-pointer items-center justify-center gap-2 rounded-[8px] border-2 border-dashed border-line-2 px-4 py-3 transition-colors hover:border-steel hover:bg-steel-soft"
              >
                <Paperclip className="h-5 w-5 text-ink-3" />
                <span className="text-sm text-ink-2">
                  {attachedFiles.length === 0 ? t("attachment.upload") : t("attachment.addMore")}
                </span>
              </label>
            ) : null}

            {attachedFiles.length > 0 ? (
              <ul className="space-y-2">
                {attachedFiles.map((file, i) => (
                  <li
                    key={`${file.name}-${file.size}-${i}`}
                    className="flex items-center gap-2 rounded-[8px] border border-line bg-canvas-2 p-3"
                  >
                    <Paperclip className="h-5 w-5 text-steel" />
                    <span className="flex-1 truncate text-sm text-ink">{file.name}</span>
                    <span className="num text-xs text-ink-3">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(i)}
                      aria-label={t("attachment.remove")}
                      className="text-ink-3 transition-colors hover:text-red-600"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}

            {fileError && <p role="alert" className={fieldErrorClass}>{fileError}</p>}
            <p className="text-xs text-ink-3">{t("attachment.supported")}</p>
          </div>
        </div>

        {submitStatus === "success" && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border border-ok/40 bg-ok/10 px-4 py-3 text-ink"
          >
            <p className="font-semibold">{t("success.title")}</p>
            <p className="text-sm">{t("success.description")}</p>
          </motion.div>
        )}

        {submitStatus === "error" && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-700"
          >
            <p className="font-semibold">{t("error.title")}</p>
            <p className="text-sm">{t("error.description")}</p>
          </motion.div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(buttonClassName("primary", "lg"), "w-full disabled:opacity-60")}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              {t("sending")}
            </>
          ) : (
            <>
              <Send className="h-5 w-5" />
              {t("submit")}
            </>
          )}
        </button>
      </form>
    </Card>
  );
}

export function ContactForm() {
  return (
    <GoogleReCaptchaProvider reCaptchaKey={envPublic.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}>
      <ContactFormContent />
    </GoogleReCaptchaProvider>
  );
}