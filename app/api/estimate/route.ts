import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import * as z from "zod";
import he from "he";
import { env } from "@/lib/env";
import { rateLimitContactForm } from "@/lib/rate-limiter";
import { validateFile } from "@/lib/file-validator";

/**
 * POST /api/estimate — SECURE STUB (server-only).
 *
 * This endpoint receives an uploaded design file plus minimal contact details,
 * runs the same protections as the contact form (reCAPTCHA, rate-limit, magic-byte
 * file validation, size cap), and forwards the request to the owner by email.
 *
 * ⚠️ ENGINE INTEGRATION POINT — the nesting/pricing engine is a BLACK BOX that
 * lives on the OWNER'S OWN SERVER. It is never called, described, or imported
 * here, and NO nesting/pricing logic ever runs in this repo or in the browser.
 * When the engine is ready, the owner-side call is added *here, server-side only*
 * (behind a secret env URL/key) to turn the forwarded request into a live
 * estimate. Until then this returns no price — it only relays the request.
 */

const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4 MB per file — fits inside Vercel Serverless Function 4.5 MB payload cap.
const MAX_TOTAL_BYTES = 4 * 1024 * 1024; // 4 MB total across all attachments per request.
const MAX_FILES = 10; // cap the number of attachments per request.

// Text/binary CAD formats carry no reliable magic bytes, so file-type cannot
// verify them; they are the core input here, so we accept them by extension +
// size. PDFs and images still go through magic-byte validation below.
const CAD_EXTENSIONS = ["dxf", "dwg", "step", "stp", "stl"];

const estimateSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  note: z.string().max(2000).optional().default(""),
  recaptchaToken: z.string(),
  locale: z.enum(["en", "ar", "tr", "fr", "de", "es", "it", "pt", "nl"]).optional().default("en"),
});

export async function POST(request: NextRequest) {
  try {
    if (!env.RESEND_API_KEY || !env.RECAPTCHA_SECRET_KEY || !env.EMAIL_FROM || !env.EMAIL_TO) {
      console.error("Missing required environment variables for estimate endpoint");
      return NextResponse.json(
        { error: "The estimate service is temporarily unavailable. Please contact us directly." },
        { status: 503 },
      );
    }

    const resend = new Resend(env.RESEND_API_KEY);

    // Distributed rate limiting (shared with the contact form).
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const rateLimitResult = await rateLimitContactForm(ip);
    if (!rateLimitResult.success && rateLimitResult.error === "Rate limit exceeded") {
      console.warn(`Estimate rate limit exceeded for IP: ${ip}`);
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(rateLimitResult.reset) },
        },
      );
    }

    const formData = await request.formData();
    const body = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      note: (formData.get("note") as string) || "",
      recaptchaToken: formData.get("recaptchaToken") as string,
      locale: (formData.get("locale") as string) || "en",
    };

    // At least one design file is required for an estimate.
    const files = formData
      .getAll("files")
      .filter((f): f is File => f instanceof File && f.size > 0);
    if (files.length === 0) {
      return NextResponse.json({ error: "A design file is required." }, { status: 400 });
    }
    if (files.length > MAX_FILES) {
      return NextResponse.json({ error: `A maximum of ${MAX_FILES} files is allowed.` }, { status: 400 });
    }

    // 🔒 Validate each file: allowlist by extension, then magic-byte validate
    // everything except CAD (which has no detectable magic bytes). This blocks
    // executables/scripts and disguised PDFs/images while still accepting real
    // engineering files. Enforce per-file and total size caps.
    let totalBytes = 0;
    const validated: { file: File; mime: string }[] = [];
    for (const file of files) {
      if (file.size > MAX_FILE_BYTES) {
        return NextResponse.json({ error: "A file exceeds the 4 MB limit." }, { status: 400 });
      }
      totalBytes += file.size;
      if (totalBytes > MAX_TOTAL_BYTES) {
        return NextResponse.json({ error: "Total file size exceeds the 4 MB limit." }, { status: 400 });
      }

      const ext = (file.name.split(".").pop() ?? "").toLowerCase();
      const isCad = CAD_EXTENSIONS.includes(ext);
      let detectedMime = isCad ? `application/cad (.${ext})` : "";
      if (!isCad) {
        if (ext !== "pdf") {
          return NextResponse.json({ error: "Unsupported file type." }, { status: 400 });
        }
        const fileValidation = await validateFile(file); // magic-byte check for PDF
        if (!fileValidation.valid) {
          console.warn(`Estimate file validation failed for ${file.name}: ${fileValidation.error}`);
          return NextResponse.json({ error: fileValidation.error || "Invalid file" }, { status: 400 });
        }
        detectedMime = fileValidation.mimeType ?? "application/pdf";
      }
      validated.push({ file, mime: detectedMime });
    }

    const data = estimateSchema.parse(body);

    // Verify reCAPTCHA server-side.
    const recaptchaResponse = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `secret=${env.RECAPTCHA_SECRET_KEY}&response=${data.recaptchaToken}`,
    });
    if (!recaptchaResponse.ok) {
      console.error("reCAPTCHA service error:", recaptchaResponse.status);
      return NextResponse.json({ error: "reCAPTCHA service unavailable." }, { status: 502 });
    }
    const recaptchaData = await recaptchaResponse.json();
    if (!recaptchaData.success || recaptchaData.score < 0.5) {
      console.warn("Estimate reCAPTCHA verification failed:", recaptchaData["error-codes"]);
      return NextResponse.json({ error: "reCAPTCHA verification failed" }, { status: 400 });
    }

    // Sanitize before putting anything in an email.
    const safeName = he.encode(data.name);
    const safeEmail = he.encode(data.email);
    const safePhone = he.encode(data.phone);
    const safeNote = he.encode(data.note);

    const attachments = await Promise.all(
      validated.map(async ({ file }) => ({
        filename: file.name,
        content: Buffer.from(await file.arrayBuffer()),
      })),
    );

    const filesHtml = validated
      .map(
        ({ file, mime }) =>
          `<li>${he.encode(file.name)} (${he.encode(mime)}, ${file.size} bytes)</li>`,
      )
      .join("");

    const html = `
      <h2>New estimate request — MSADDI.EST</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Phone:</strong> ${safePhone}</p>
      <p><strong>Locale:</strong> ${he.encode(data.locale)}</p>
      <p><strong>Note:</strong><br/>${safeNote.replace(/\n/g, "<br/>") || "—"}</p>
      <p><strong>Files (${validated.length}):</strong></p>
      <ul>${filesHtml}</ul>
    `;

    const result = await resend.emails.send({
      from: env.EMAIL_FROM,
      to: env.ORDERS_EMAIL_TO,
      subject: `Estimate request — ${safeName}`,
      html,
      attachments,
    });

    if (result.error) {
      console.error("Failed to send estimate email:", result.error);
      return NextResponse.json({ error: "Failed to send request. Please try again." }, { status: 500 });
    }

    // No price is returned — the engine on the owner's server is not wired yet.
    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid form data", details: error.errors }, { status: 400 });
    }
    console.error("Estimate endpoint error:", error);
    return NextResponse.json({ error: "Failed to send request. Please try again." }, { status: 500 });
  }
}
