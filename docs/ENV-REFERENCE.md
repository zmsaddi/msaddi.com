# مرجع متغيّرات البيئة — موقع مسدّي (msaddi.com)

> **تنبيه أمني صارم:** يُمنع منعًا باتًّا كتابة أي قيمة سرّية حقيقية في هذا الملف أو في أي ملف داخل المستودع. جميع القيم الحقيقية تُحفظ حصريًا في **Vercel Dashboard → Project Settings → Environment Variables** (وللتطوير المحلي في `.env.local` غير المتتبَّع في Git).

## 1. المتغيّرات السرّية على الخادم فقط (Server-Only)

| اسم المتغيّر | الإلزام | المكان | الغرض |
|---|---|---|---|
| `RESEND_API_KEY` | إلزامي | Vercel Env (`Production`, `Preview`, `Development`) + `.env.local` | مفتاح واجهة Resend لإرسال رسائل نماذج التواصل وطلبات عرض السعر. |
| `RECAPTCHA_SECRET_KEY` | إلزامي | Vercel Env (`Production`, `Preview`, `Development`) + `.env.local` | المفتاح السرّي لـ Google reCAPTCHA v3 للتحقّق على الخادم (`siteverify`). |
| `EMAIL_FROM` | إلزامي | Vercel Env + `.env.local` | عنوان المرسِل الموثَّق على نطاق `msaddi.com` في Resend. |
| `EMAIL_TO` | إلزامي | Vercel Env + `.env.local` | صندوق البريد المستقبِل لرسائل نموذج «اتصل بنا» العام. |
| `ORDERS_EMAIL_TO` | اختياري (له افتراضي) | Vercel Env + `.env.local` | صندوق البريد المخصّص لاستقبال طلبات عرض السعر وملفات التصميم (`/api/estimate`). |
| `KV_URL` | تلقائي من Vercel Storage | Vercel KV Integration | عنوان اتصال Redis/KV لمحدّد المعدّل الموزّع (`rate-limiter`). |
| `KV_REST_API_URL` | تلقائي من Vercel Storage | Vercel KV Integration | نقطة REST لقاعدة Vercel KV. |
| `KV_REST_API_TOKEN` | تلقائي من Vercel Storage | Vercel KV Integration | رمز الوصول السرّي لـ Vercel KV. |
| `KV_REST_API_READ_ONLY_TOKEN` | تلقائي من Vercel Storage | Vercel KV Integration | رمز القراءة فقط لـ Vercel KV. |

## 2. المتغيّرات العلنية للواجهة (Public — `NEXT_PUBLIC_*`)

| اسم المتغيّر | الإلزام | المكان | الغرض |
|---|---|---|---|
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | إلزامي | Vercel Env + `.env.local` | مفتاح الموقع العلني (Site Key) لـ Google reCAPTCHA v3 في نماذج الواجهة. |
| `NEXT_PUBLIC_SITE_URL` | اختياري (له افتراضي) | Vercel Env + `.env.local` | الرابط الأساسي للإنتاج لبناء `canonical` و`hreflang` و`sitemap`. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | اختياري | Vercel Env + `.env.local` | معرّف القياس لـ Google Analytics 4. |

## 3. متغيّرات محرّك التعشيق والتسعير (المسار 2 — مستقبلي، خادم فقط)

عند ربط محرّك المالك (الصندوق الأسود) لاحقًا في `app/api/estimate/route.ts`، تُضاف عناوين ومفاتيح الربط في **Vercel Env (Server-Only)** فقط دون بادئة `NEXT_PUBLIC_` ودون إيداع أي قيمة أو كود للمحرّك داخل هذا المستودع.
