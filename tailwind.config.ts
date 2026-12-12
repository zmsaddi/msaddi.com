import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Redesign 2026-12 · steel/charcoal neutral palette (architectural
        //    luxury). The only design-color system; MD3 tokens were removed in
        //    Task 9 once every page had migrated.
        ink: "#16191D",       // primary text (charcoal)
        "ink-2": "#565D65",   // secondary text
        "ink-3": "#676E77",   // muted text — WCAG AA (4.7:1 on canvas, 5.2:1 on card)
        line: "#E3E6EA",      // hairline borders
        "line-2": "#D3D8DE",  // stronger borders
        card: "#FFFFFF",      // card surface
        canvas: "#F4F5F7",    // page background
        "canvas-2": "#EBEDF0",// alt background band
        steel: {
          DEFAULT: "#4E5B68", // steel accent
          dark: "#36414C",    // dark steel (dark bands)
          light: "#C3CCD5",   // polished steel on dark backgrounds
          soft: "rgba(78,91,104,0.10)", // steel tint fill
        },
        ok: "#4F7A3A",        // muted success (estimate confirmations)
      },
      fontFamily: {
        // Redesign 2026-12 · Almarai for Arabic, Inter (latin + latin-ext) for
        // Latin/Turkish locales, IBM Plex Mono for numbers (.num).
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        almarai: ["var(--font-almarai)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      animation: {
        "laser-beam": "laser 3s ease-in-out infinite",
        "metal-shine": "shine 3s ease-in-out infinite",
        "fade-up": "fadeUp 0.6s ease-out",
        "fade-in": "fadeIn 0.6s ease-out",
      },
      keyframes: {
        laser: {
          "0%, 100%": { opacity: "0", transform: "translateX(-100%)" },
          "50%": { opacity: "1", transform: "translateX(100%)" },
        },
        shine: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      screens: {
        '4k': '1920px',
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
};

export default config;