# MSADDI.EST — Brief for the Nesting/Pricing Engine & Tool Team

_Written for the external engine/tool team. Values are the live design system of the
msaddi.com site (Next.js). Dated 2026-12-09._

> **Security rule that governs everything below:** no nesting/pricing logic, formulas,
> parameters, or material prices ever live in the browser or in the website repo. The
> engine is a **black box on the owner's own server**, called **server-side only** via a
> secret env URL + key. The website only sends inputs and renders outputs. No production
> source maps. Build this tool to that contract.

## 1. Brand colors (exact hex) — LIGHT theme is the reference

| Role | Hex |
|------|-----|
| Primary action (buttons/CTA) | `#16191D` (charcoal "ink") |
| Steel accent | `#4E5B68` · dark `#36414C` · polished-light `#C3CCD5` · soft fill `rgba(78,91,104,0.10)` |
| Page background | `#F4F5F7` · alternate band `#EBEDF0` |
| Surface / cards | `#FFFFFF` |
| Text — primary | `#16191D` |
| Text — secondary | `#565D65` |
| Text — muted | `#969DA5` |
| Borders — hairline / strong | `#E3E6EA` / `#D3D8DE` |
| Success (muted) | `#4F7A3A` |
| Logo blue (LOGO ONLY — never a UI accent) | `#007BFF` |

Theme: **light only** for the new identity. Do not design a dark theme for the tool.

## 2. Fonts

- **Almarai** — headings + body, Arabic + Latin. Weights 400 / 700 / 800.
- **IBM Plex Mono** — all numbers, measurements and prices. Weights 400 / 500 / 600.
  Applied via a `.num` utility: `font-variant-numeric: tabular-nums lining-nums; direction: ltr; unicode-bidi: isolate;`
  (numbers stay LTR and tabular even inside RTL Arabic).
- Fallback stack: `Inter, system-ui, sans-serif`. Loaded via `next/font/google` (self-hosted), `display: swap`.
- Sizes: H1 36→60px (`text-4xl`→`text-6xl`), H2 30→48px, body 16–18px, eyebrow 13px bold uppercase, letter-spacing 0.08em, steel color.

## 3. Logo & brand

- File served at `/logo.png` (native ~260×94, ratio 2.77:1). Header: responsive 110→260px wide. Footer: 160×58.
- Brand name spelling: **مسدّي** / **MSADDI** / **MSADDI.EST** — never «مصدي». Image watermark: `MSADDI.EST`.
- Logo blue is reserved for the logo mark only; the UI accent is steel/charcoal.

## 4. Style reference & feel

- Reference: **lapas.io**. Direction: "architectural luxury" — wide spacing, large confident headings,
  quiet edges, real hero photography, neutral industrial-metal palette.
- Feel: **minimal + technical** (not playful, not bold-colorful).
- Signature patterns to echo: dark steel statistics band, thin hairline dividers, a prominent "estimate"
  card, a real-workshop photo band, numbered `01 / 02 / 03` steps.

## 5. Tech stack

- **Next.js 14.2 (App Router)** · TypeScript · **Tailwind CSS 3.4** (+ `@tailwindcss/forms`, `@tailwindcss/typography`).
- i18n: **next-intl**. Animation: framer-motion. Icons: **lucide-react**. Forms: react-hook-form + zod.
- Email: Resend. Rate-limit: @vercel/kv. Host: **Vercel**.
- CSS = Tailwind + a custom token layer. Color tokens (use these class names):
  `ink`, `ink-2`, `ink-3`, `line`, `line-2`, `card`, `canvas`, `canvas-2`,
  `steel` (`steel-dark`, `steel-light`, `steel-soft`), `ok`.
  Fonts: `font-almarai`, `.num` (mono). Shared primitives: `Button`, `Section`, `SectionHeading`, `StatBar`, `Card`, `PhotoBand`.

## 6. Languages & direction

- **9 languages**: `ar` (canonical, **RTL**), `en`, `tr`, `fr`, `de`, `es`, `it`, `pt`, `nl` (all **LTR**).
- `ar` is the base; other locales inherit missing keys from `en` via deepMerge.
- The tool **must support RTL + LTR** and plug into next-intl (strings in locale JSON, nothing hardcoded).

## 7. Where the tool lives

- **Track 1 (done):** an estimate **card** is embedded on the home page at anchor `#estimate`; the header CTA
  «قدّر سعرك» links to `/{locale}#estimate`. Secure endpoint **`POST /api/estimate`** (server-only) already
  exists as a stub: reCAPTCHA v3 + KV rate-limit + file size/type check + Resend to the owner, **no price**.
- **Track 2 (your tool — not built yet):** the full interactive **nesting + pricing** experience. The customer
  **sees the output** (part layout on the sheet, utilization %, sheet count, estimated price) and **controls the
  inputs** (material / thickness / quantity / sheet size / spacing / rotation …). Suggested route:
  `/{locale}/estimate` (full page, **with site header + footer**).
- **Integration point:** `app/api/estimate/route.ts` has an explicit `ENGINE INTEGRATION POINT` comment. When
  your engine is ready, the owner-side call is wired **there, server-side only**, behind a secret env URL/key.
  The engine code never enters this repo; the browser never sees the algorithm or prices.

## 8. Components to reuse (so the tool looks native)

**Button** — `primary` = charcoal fill, `steel`, `ghost` = outline; sizes `md`/`lg`; ~4px radius:
```
base: inline-flex items-center justify-center gap-2 rounded font-bold min-h-[44px]
      focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2
primary: bg-ink text-white hover:bg-steel-dark
steel:   bg-steel text-white hover:bg-steel-dark
ghost:   bg-transparent text-ink border border-line-2 hover:bg-steel-soft
md: px-5 py-3 text-[15px]   lg: px-7 py-4 text-base
```
**Input / select / textarea:**
```
w-full min-h-[44px] rounded border border-line-2 bg-canvas px-3 py-2.5 text-ink
placeholder:text-ink-3 focus:border-steel focus:outline-none focus:ring-2 focus:ring-steel/30
```
**Card:** `rounded-[10px] border border-line bg-card` + soft shadow; `interactive` adds a quiet hover lift.
**Numbers everywhere (dimensions, %, price, counts):** wrap in `<span class="num">…</span>`.

The file `components/sections/home/estimate-card.tsx` is the closest live reference for the tool's form look
(dropzone, fields, states) — mirror it.

## 9. Domain

- Website: **msaddi.com** (Vercel). Repo: `github.com/zmsaddi/msaddi.com`.
- The engine server will be a **separate secret host** on the owner's infrastructure, referenced only via a
  Vercel environment variable (URL + key) — never committed, never exposed to the browser. Cloudflare in front
  of the engine host is fine as long as the website reaches it server-side only.

## 10. Authentication (online order accounts — owner decision 2026-12-09)

Scope note: lead-capture forms (quote / estimate / contact) stay **login-free** — never gate lead capture
behind sign-in. Auth applies only to the future online order-registration + tracking experience.

Owner-chosen methods, ordered by cost (constraint: "highest tech at lowest cost"):

1. **Google Sign-In — primary, most prominent button. Free.** Most customers log in here at zero cost.
2. **Phone OTP via WhatsApp — secondary**, for users without Google only. The per-message OTP is the ONLY
   recurring cost, so it fires rarely by design. Use **WhatsApp, not SMS** (cheaper + more reliable + widely
   used in Syria); confirm final per-message price at build time. (Email magic-link was considered and dropped.)

Implementation guidance:
- Use a **managed auth backend** on its free tier (Supabase or Firebase) — no auth servers to run, no passwords
  stored (lowest ops cost + lowest security liability).
- Authentication is **completely separate from the engine**. The engine stays a black box on the owner's secret
  host (see §9); accounts/order metadata live in the app DB. Login must never expose or touch engine internals.
- Order specs (material / thickness / quantity / file) are still entered per order; the account only carries
  identity + contact + order history, so returning customers skip re-typing contact details.
