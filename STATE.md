# حالة المشروع — موقع مسدّي

آخر تحديث: 2026‑12‑12 (بعد النشر على `main`)

## الحالة الإنتاجية الحيّة (`msaddi.com` — فرع `main`)
- **المسار 1 منشور وحيّ على `main`:** hash الدمج على `main`: `82f78db` (`82f78db4fb4faade51db5f63e7fcdb7321386a23`) — **274 صفحة ساكنة**، بناء Vercel الإنتاجي ناجح (`state: "success"`).
- **فحص ما بعد النشر على الموقع الحيّ (`https://www.msaddi.com`):**
  - `/ar` و`/tr` و`/en`: الهوية الفولاذية الفحمية حيّة، خط `Almarai` في العربية و`Inter` (`latin-ext`) في التركية/الإنجليزية، صفر تسرّب إنجليزي في `/tr`، **0 أخطاء Console**، وسطر حقوق الفوتر مطابق حرفيًا (`© 2026 MSADDI.EST — جميع الحقوق محفوظة · تطوير وتصميم Imprexus.es`).
  - `hreflang` و`rel="canonical"` و`https://www.msaddi.com/robots.txt` و`https://www.msaddi.com/sitemap.xml` (وملفات `/api/sitemap/ar` = 35 رابطًا و`/api/sitemap/pt` = 10 روابط بلا مقالات غير مترجمة) تعمل وتُحلّ بـ `HTTP 200`.
  - **تنبيه تشغيلي عاجل من اختبار `/api/estimate` الحيّ:** طلب الاختبار الحيّ على `https://www.msaddi.com/ar` اجتاز فحص الملف (`test-part.dxf`) واجتاز Google reCAPTCHA v3 على الإنتاج، لكنه أعاد **`HTTP 500`** عند خطوة الإرسال عبر Resend (`to: ORDERS_EMAIL_TO` = `orders@msaddi.com`). السبب المحصور في الكود: رفض Resend لعنوان المرسِل/المستقبِل في متغيّرات Vercel الإنتاجية (مثل بقاء `EMAIL_FROM=onboarding@resend.dev` الذي يرفض الإرسال لغير بريد صاحب حساب Resend، أو عدم توثيق نطاق `msaddi.com` / مفتاح `RESEND_API_KEY` في لوحة Vercel).

## حقيقة تقنية مُثبَتة (أساس `deepMerge`)
- **أساس الوراثة في الكود هو `en` لا `ar`:** في `config/locales.ts` (`defaultLocale = 'en'`) و`i18n/request.ts` (`deepMerge(en, loc)`). ويفرض `scripts/check-i18n-parity.mjs` وجود كل مفاتيح `en` في جميع اللغات التسع دون نقص.

## منتظَر من المالك («يحتاج المالك»)
1. **عاجل — ضبط Resend في Vercel Env:** تدوير وتحديث `RESEND_API_KEY` وتوثيق نطاق الإرسال `msaddi.com` في Resend وضبط `EMAIL_FROM` (من نطاق `@msaddi.com` الموثَّق لا `onboarding@resend.dev`) و`ORDERS_EMAIL_TO` (`orders@msaddi.com`) في لوحة Vercel، وتدوير `RECAPTCHA_SECRET_KEY`، ثم إعادة تجربة إرسال بطاقة «اطلب عرض سعر» لتأكيد `HTTP 200` ووصول الرسالة لصندوق البريد.
2. **تطهير تاريخ Git القديم (اختياري بموافقة المالك):** تشغيل أمر `git filter-repo` الموثَّق في `docs/audit-2026-12-12.md`.
3. **المسار 2 (تجربة التعشيق + التسعير):** لم يُلمَس — **ينتظر دليل المالك الكامل**.
4. **تحسينات لاحقة بقرار المالك:** رفع مباشر (Vercel Blob / S3) لملفات CAD الأكبر من `4 MB`؛ صور إضافية للمنشأة والبلص والكبس؛ والبتّ في الأقسام المترجمة المحفوظة غير المعروضة في `locales`.
