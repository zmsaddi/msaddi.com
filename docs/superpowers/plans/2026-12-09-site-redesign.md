# خطة إعادة تصميم موقع مسدّي (المسار 1) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: استخدم superpowers:subagent-driven-development (موصى به) أو superpowers:executing-plans لتنفيذ الخطة مهمةً مهمة. الخطوات بصيغة `- [ ]` للتتبّع.
>
> **اقرأ أولًا (جلسة جديدة):** `CLAUDE.md` · `STATE.md` · `docs/owner-decisions.md` · `docs/superpowers/specs/2026-12-09-redesign-and-estimate-design.md`. ثم اعمل بموجب playbook المالك `D:\Claude-Playbook\PLAYBOOK-ar.md`.

**Goal:** إعادة كساء موقع مسدّي بالهوية المعتمدة (معماري فخم · فولاذي فحمي · خط Almarai) عبر كل الأقسام والـ9 لغات، بصفر أخطاء بناء ومعيار هندسي بمستوى كبرى الشركات.

**Architecture:** طبقة نظام تصميم جديدة (توكِنز Tailwind + خط Almarai + globals) تُضاف **بجانب** توكِنز MD3 الحالية لتفادي الكسر؛ ثم primitives مشتركة؛ ثم كساء قسمًا‑قسمًا مع بوابة بناء بعد كل مجموعة؛ ثم إزالة توكِنز MD3 القديمة؛ ثم نشر. المسار الثاني (تجربة التعشيق/التسعير) **خارج هذه الخطة** وينتظر دليل المالك.

**Tech Stack:** Next.js 14.2 (App Router) · TypeScript · Tailwind · next-intl (9 لغات، ar أساس) · next/font/google (Almarai + IBM Plex Mono) · framer-motion · lucide-react.

**Spec:** `docs/superpowers/specs/2026-12-09-redesign-and-estimate-design.md`

**نقطة البداية:** الأساس أخضر معروف (2026‑12‑09): `type-check=0`, `build=0`, ~321 صفحة. لا تبدأ من حالة حمراء.

## Global Constraints

- **صفر أخطاء بناء، بوابة بعد كل مهمة:** `npm run type-check` نظيف + `npm run lint` بلا أخطاء + `npm run build` exit 0 (~321 صفحة). لا دمج/نشر وبوابة حمراء. صفر تحذيرات hydration/console.
- **الهوية (قيم حرفية):** خلفية `#F4F5F7` / `#EBEDF0`؛ بطاقة `#FFFFFF`؛ نص `#16191D` / `#565D65` / `#969DA5`؛ حدود `#E3E6EA` / `#D3D8DE`؛ فولاذ `#4E5B68` (داكن `#36414C`, soft `rgba(78,91,104,.10)`)؛ فولاذ مصقول `#C3CCD5`؛ نجاح `#4F7A3A`. لا نحاس، لا ألوان زاهية، الأزرق للشعار فقط.
- **الخطوط:** قائمة خط كل صفحة عربية تبدأ بـ **Almarai** ثم Inter ثم sans-serif؛ الأرقام/القياسات/الأسعار بـ **IBM Plex Mono**. لا خطوط زخرفية. أوزان Almarai: 400/700/800.
- **العلامة:** «مسدّي» / «MSADDI» / «MSADDI.EST» (ليست «مصدي»).
- **سطر الحقوق في الفوتر (حرفيًا، يُترجَم ما عدا الاسمين):** `© 2026 MSADDI.EST — جميع الحقوق محفوظة · تطوير وتصميم Imprexus.es`.
- **الأمان:** لا منطق تعشيق/تسعير في المتصفح؛ لا source maps في الإنتاج (`productionBrowserSourceMaps:false` في next.config.mjs)؛ نقطة التقدير تستدعي الخادم فقط.
- **المعيار:** WCAG 2.1 AA (تباين، HTML دلالي، لوحة مفاتيح، `prefers-reduced-motion`)؛ Lighthouse ≥ 95؛ لا نص مكتوب بالكود (كله في locales).
- **نهايات الأسطر:** autocrlf=true، بلا .gitattributes. حرّر بأداة تحرير الملفات فقط (لا heredoc/printf)؛ تحقّق أن `git diff --numstat` == `--ignore-space-at-eol`.
- **قيمة مشتركة:** عند تغيير أي توكِن، أحصِ كل الأماكن المربوطة وقِس الأثر في الخطوة نفسها.

## Review Focus

- **RTL في العربية:** كل قسم مكسوّ يُفحص بصريًا في `ar` (حشوات/هوامش/أيقونات متجهة صحيحةً، لا قلب تخطيط). اختبار كل مهمة واجهة: لقطة صفحة `ar` + فحص بصري.
- **خط العربية الاحتياطي:** إن لم يُحمَّل Almarai تختار الأجهزة خطًا رديئًا. خطوة في المهمة 0: تأكيد أن متغيّر `--font-almarai` أول العائلة في `html[lang=ar]`، ولقطة ترى Almarai فعلًا.
- **سلامة ترجمات اللغات:** es/it/pt/nl ناقصة وترث en عبر deepMerge؛ أي مفتاح جديد (الحقوق) يُضاف إلى ar+en على الأقل، ويُبنى للغات التسع بلا مفتاح مفقود. خطوة في المهمة 2: بناء يؤكّد 321 صفحة بلا خطأ مفتاح.
- **تباين التوكِن المشترك:** تغيير قيم الألوان قد يكسر تباين مكوّن مربوط بالقديم. المهمة 9 (التنظيف) تفحص تباين كل صفحة قبل إزالة MD3.
- **الأرقام العربية:** لا أقواس حول أرقام لاتينية داخل جملة عربية؛ تُراجع كل الأرقام في المهمة 9 على لقطات `ar`.

---

### Task 0: أساس نظام التصميم (توكِنز + خطوط + globals)

**Files:**
- Modify: `tailwind.config.ts` (إضافة توكِنز الفولاذ بجانب MD3)
- Modify: `app/[locale]/layout.tsx` (تحميل Almarai + IBM Plex Mono، ضبط متغيّرات العائلة على `<body>`/`<html>`)
- Modify: `app/globals.css` (قاعدة الخط العربي، أدوات: `.num`, `.eyebrow`, شبكة خفيفة)
- Modify: `next.config.mjs` (`productionBrowserSourceMaps:false`)

**Interfaces:**
- Produces: توكِنز Tailwind `steel`, `ink`, `ink-2`, `ink-3`, `line`, `line-2`, `card`, `bg`, `bg-2`, `steel-light`؛ متغيّرات CSS `--font-almarai`, `--font-mono`؛ أداة `.num` (IBM Plex Mono, tabular, dir=ltr). تستهلكها كل المهام اللاحقة.

- [ ] **Step 1 (acceptance):** حدّد المعيار: بعد التنفيذ، صفحة `ar/` تُظهر خلفية فولاذية فاتحة ونصوصًا بخط Almarai (لا Cairo/Tajawal)، وبناء أخضر.
- [ ] **Step 2:** أضِف التوكِنز إلى `tailwind.config.ts` بالقيم الحرفية أعلاه (لا تحذف MD3 بعد). أضِف `fontFamily.almarai` و`fontFamily.mono`.
- [ ] **Step 3:** في `layout.tsx` استورد `Almarai` (weights 400/700/800, subset `arabic`+`latin`, `variable:"--font-almarai"`, display swap, preload true لـ ar) و`IBM_Plex_Mono` (weights 400/500/600, `variable:"--font-mono"`). ضَع المتغيّرات على `<html>` واجعل `<body>` يبدأ عائلته بـ `var(--font-almarai)`.
- [ ] **Step 4:** في `globals.css` اضبط `html[lang="ar"] body{font-family:var(--font-almarai),"Inter",sans-serif}`، و`.num{font-family:var(--font-mono);font-variant-numeric:tabular-nums;direction:ltr;unicode-bidi:isolate}`، وفئة `.eyebrow`.
- [ ] **Step 5:** في `next.config.mjs` اضبط `productionBrowserSourceMaps:false`.
- [ ] **Step 6 (gate):** `npm run type-check && npm run lint && npm run build` → كلها خضراء، ~321 صفحة.
- [ ] **Step 7 (visual):** شغّل `next dev`، التقط لقطة `/ar` (بأداة متصفح بلا تحريك فأرة المالك)، أكّد Almarai والخلفية الفولاذية. أرفق اللقطة للمالك.
- [ ] **Step 8:** Commit: `feat(design): add steel/charcoal tokens + Almarai/Plex fonts foundation`.

---

### Task 1: المكوّنات المشتركة (primitives)

**Files:**
- Create: `components/ui/button.tsx`, `components/ui/section.tsx`, `components/ui/section-heading.tsx` (Eyebrow+H2+p), `components/ui/stat-bar.tsx`, `components/ui/card.tsx`, `components/ui/photo-band.tsx`
- Test/verify: استعمال تجريبي داخل الرئيسية (المهمة 3)

**Interfaces:**
- Produces: `<Button variant="primary|steel|ghost">`, `<Section>`, `<SectionHeading eyebrow title subtitle>`, `<StatBar items>`, `<Card>`, `<PhotoBand src caption eyebrow>`. تستهلكها كل أقسام العرض.

- [ ] **Step 1:** اكتب كل primitive بتوكِنز المهمة 0 فقط (لا ألوان ثابتة). أزرار بحواف ~4px، بطاقات ~10px، ظل ناعم.
- [ ] **Step 2 (gate):** `npm run type-check` نظيف.
- [ ] **Step 3:** Commit: `feat(design): shared UI primitives`.

> ملاحظة: primitives وحدها لا تُعرَض؛ بوابتها البصرية تأتي مع أول قسم يستعملها (المهمة 3).

---

### Task 2: الهيدر + الفوتر + سطر الحقوق

**Files:**
- Modify: `components/layout/header.tsx`, `components/layout/footer.tsx`
- Modify: `locales/ar/*.json` و`locales/en/*.json` (namespace الفوتر: مفتاحا `copyright` و`developer`)

**Interfaces:**
- Consumes: primitives (Task 1).
- Produces: فوتر يحوي سطر الحقوق بكل اللغات (البقية ترث en).

- [ ] **Step 1:** أضِف مفاتيح الفوتر: `copyright` = «© 2026 MSADDI.EST — جميع الحقوق محفوظة» (مترجمة)، `developer` = «تطوير وتصميم Imprexus.es» (تُترجم «تطوير وتصميم»، يبقى Imprexus.es لاتينيًّا). ar + en.
- [ ] **Step 2:** اكسُ الهيدر (شفاف blur، قائمة، CTA «قدّر سعرك») والفوتر بالتوكِنز + أضِف سطر الحقوق.
- [ ] **Step 3 (gate):** `type-check && lint && build` (321 صفحة، لا مفتاح مفقود في أي لغة).
- [ ] **Step 4 (visual):** لقطة الفوتر في `ar` و`en` — سطر الحقوق صحيح.
- [ ] **Step 5:** Commit: `feat(design): header + footer + copyright line`.

---

### Task 3: الصفحة الرئيسية (الصفحة المرجعية) + بطاقة التقدير

**Files:**
- Modify: `components/sections/home/{hero-section,about-section,capabilities-section,services-section,cta-section}.tsx`
- Create: `components/sections/home/estimate-card.tsx` (رفع ملف → طلب عرض سعر، **بلا رقم ملفَّق**؛ يستدعي نقطة خادم)
- Create: `app/api/estimate/route.ts` (**stub آمن** server-side: يستقبل الرفع + reCAPTCHA + rate-limit + حدّ حجم، يحوّل الطلب إلى المالك عبر Resend؛ **لا منطق تعشيق/تسعير**؛ جاهز لاستبدال النداء بمحرّك المالك لاحقًا)
- Modify: `locales/ar|en/home.json` (نصوص البطاقة)

**Interfaces:**
- Consumes: primitives (Task 1)، نمط بصري يصبح مرجعًا لبقية الأقسام.
- Produces: نمط الصفحة المرجعي + `POST /api/estimate` (server-only).

- [ ] **Step 1:** اكسُ أقسام الرئيسية بالهوية: hero (عنوان كبير + lead + أزرار + بطاقة التقدير + شريط صورة ورشة حقيقية)، إحصاءات داكنة (StatBar)، خطوات 01/02/03، خدمات (Card+صور حقيقية)، CTA.
- [ ] **Step 2:** بطاقة التقدير: منطقة رفع (DXF/DWG/STEP/STL، حد 25MB)، زرّ «أرسل الطلب إلينا» → `POST /api/estimate`. لا سعر رقمي قبل المحرّك؛ أظهر «سيصلك تقديرنا» بعد الإرسال.
- [ ] **Step 3:** نقطة `/api/estimate`: تحقّق reCAPTCHA، rate-limit (@vercel/kv موجود)، فحص نوع/حجم الملف (`file-type` موجود)، إرسال للمالك عبر Resend. علّق صراحةً: «نقطة ربط المحرّك — المنطق على خادم المالك».
- [ ] **Step 4 (gate):** `type-check && lint && build` أخضر.
- [ ] **Step 5 (visual):** لقطة `/ar` كاملة؛ راجع RTL والخط والأرقام. **اعرضها على المالك واطلب موافقته على النمط المرجعي قبل التوسّع (المهام 4‑8).**
- [ ] **Step 6:** Commit: `feat(home): reskin + estimate card + secure /api/estimate stub`.

> **بوابة المالك:** لا تبدأ المهام 4‑8 قبل موافقة المالك على الصفحة المرجعية. (تقليل إعادة العمل — درس playbook.)

---

### Task 4: صفحة «مَن نحن»
**Files:** Modify `components/sections/about/{about-hero,expertise-section,mission-vision,timeline,values-section,about-cta}.tsx`
- [ ] **Step 1:** كساء بالنمط المرجعي والتوكِنز.
- [ ] **Step 2 (gate):** `type-check && lint && build` أخضر.
- [ ] **Step 3 (visual):** لقطة `/ar/about`.
- [ ] **Step 4:** Commit: `feat(about): reskin`.

---

### Task 5: الخدمات + تفاصيل الخدمة
**Files:** Modify `components/sections/services/*` (hero, service-grid, service-card, industries-section, capabilities-table, service-cta, و service-detail-{hero,features,specs,process,gallery,faq,cta}). لا تلمس `services-data.ts`.
- [ ] **Step 1:** كساء كل المكوّنات بالنمط المرجعي.
- [ ] **Step 2 (gate):** `type-check && lint && build` أخضر.
- [ ] **Step 3 (visual):** لقطة `/ar/services` وصفحة خدمة واحدة.
- [ ] **Step 4:** Commit: `feat(services): reskin list + detail`.

---

### Task 6: صفحة تواصل
**Files:** Modify `components/sections/contact/{contact-hero,contact-form,contact-info,map-section}.tsx`
- [ ] **Step 1:** كساء بالنمط المرجعي؛ أبقِ منطق النموذج/التحقق/الرفع كما هو (غيّر المظهر فقط).
- [ ] **Step 2 (gate):** `type-check && lint && build` أخضر.
- [ ] **Step 3 (visual):** لقطة `/ar/contact`؛ جرّب إرسال النموذج محليًا (أو «لم يُختبر» إن تعذّر).
- [ ] **Step 4:** Commit: `feat(contact): reskin`.

---

### Task 7: المدوّنة (كساء الهيكل فقط)
**Files:** Modify `app/[locale]/blog/page.tsx`, `app/[locale]/blog/[slug]/page.tsx`, و`app/globals.css` (`.article-body`).
- [ ] **Step 1:** اكسُ القوائم وهيكل المقال بالتوكِنز. **لا تمسّ** المحتوى ولا `article-protection.tsx` ولا منطق i18n/fallback ولا مسارات الصور.
- [ ] **Step 2 (gate):** `type-check && lint && build` أخضر؛ المدوّنة تُولّد كما قبل.
- [ ] **Step 3 (visual):** لقطة `/ar/blog` ومقال واحد؛ تأكّد أن المخططات والحماية سليمة.
- [ ] **Step 4:** Commit: `feat(blog): reskin chrome only`.

---

### Task 8: سياسات (privacy + terms)
**Files:** Modify `app/[locale]/privacy/page.tsx`, `app/[locale]/terms/page.tsx`.
- [ ] **Step 1:** كساء بالنمط المرجعي (نص قابل للقراءة، عرض عمود مريح).
- [ ] **Step 2 (gate):** `type-check && lint && build` أخضر.
- [ ] **Step 3:** Commit: `feat(legal): reskin privacy + terms`.

---

### Task 9: التنظيف + البوابة النهائية + فحص المعيار

**Files:** Modify `tailwind.config.ts` (إزالة توكِنز MD3 القديمة)، وأي بقايا.
- [ ] **Step 1:** ابحث في الشجرة عن استعمالات توكِنز MD3 القديمة (`primary`, `surface`, `text-primary`, `metal-*`…)؛ أحصِها، وبدّلها بالتوكِنز الجديدة، ثم احذف القديمة من `tailwind.config.ts`.
- [ ] **Step 2 (gate كامل):** `type-check` نظيف + `lint` بلا أخطاء + `build` exit 0 (321 صفحة).
- [ ] **Step 3 (معيار):** افحص كل صفحة رئيسية في `ar`: تباين AA، لا أرقام قديمة، لا أقواس حول أرقام لاتينية، RTL سليم؛ شغّل Lighthouse (هدف ≥95). أصلح ما يقلّ.
- [ ] **Step 4 (visual):** لقطات `ar` لكل الصفحات الرئيسية للمالك.
- [ ] **Step 5:** Commit: `refactor(design): remove legacy MD3 tokens; final quality gate`.

---

### Task 10: النشر (ببوابة المالك)
- [ ] **Step 1:** تأكّد أن آخر بوابة كاملة خضراء وأن لا ملاحظة جاهزية نشر واحدة.
- [ ] **Step 2:** اعرض على المالك ملخّصًا + لقطات، واطلب كلمة النشر.
- [ ] **Step 3 (بعد موافقته):** `git push origin preview` ثم `git push origin preview:main`.
- [ ] **Step 4:** حدّث `STATE.md`: المسار 1 منشور؛ المسار 2 ينتظر دليل المالك.

---

## Self-Review (ملخّص الفحص الذاتي)
- **تغطية الـ spec:** الهوية (Task 0‑1)، الحقوق/الأمان (Task 2‑3 + Global)، كل الأقسام (Task 2‑8)، التنظيف/المعيار (Task 9)، النشر (Task 10). المسار 2 (تعشيق/تسعير) مستثنى عمدًا — خطة منفصلة بعد دليل المالك.
- **Review Focus:** RTL وخط العربية ولقطات في كل مهمة واجهة؛ سلامة الترجمات في Task 2؛ التباين/الأرقام في Task 9.
- **التناسب:** الخطة أطول من الـ spec لأنها عبر 9 لغات وكثير من المكوّنات؛ لا أجساد مكوّنات هنا، فقط توكِنز حرفية وواجهات وبوابات.
