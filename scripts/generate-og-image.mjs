// Generates public/og-image.png (1200x630) — the social share card referenced
// by app/layout.tsx and config/seo.ts. Run: node scripts/generate-og-image.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "og-image.png");

const W = 1200;
const H = 630;

const svg = `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0D1116"/>
      <stop offset="55%" stop-color="#141A20"/>
      <stop offset="100%" stop-color="#1E2A3A"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#007BFF"/>
      <stop offset="100%" stop-color="#4DA3FF"/>
    </linearGradient>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <!-- left accent bar -->
  <rect x="0" y="0" width="14" height="${H}" fill="url(#accent)"/>
  <!-- subtle corner glow -->
  <circle cx="1120" cy="110" r="220" fill="#007BFF" opacity="0.10"/>

  <g font-family="Arial, Helvetica, sans-serif">
    <text x="90" y="210" fill="#FFFFFF" font-size="96" font-weight="700" letter-spacing="2">MSADDI.EST</text>
    <text x="92" y="270" fill="#4DA3FF" font-size="34" font-weight="700" letter-spacing="1">SHEET METAL LASER CUTTING &amp; FABRICATION</text>
    <text x="92" y="330" fill="#C7CDD4" font-size="30" font-weight="400">Aleppo, Syria  •  60+ years of precision metalwork</text>

    <!-- spec chips -->
    <g font-size="26" font-weight="700">
      <rect x="90"  y="400" width="190" height="62" rx="31" fill="#1B2430" stroke="#2C3A4A"/>
      <text x="185" y="440" fill="#FFFFFF" text-anchor="middle">40mm</text>

      <rect x="300" y="400" width="300" height="62" rx="31" fill="#1B2430" stroke="#2C3A4A"/>
      <text x="450" y="440" fill="#FFFFFF" text-anchor="middle">6000×2500mm</text>

      <rect x="620" y="400" width="170" height="62" rx="31" fill="#1B2430" stroke="#2C3A4A"/>
      <text x="705" y="440" fill="#FFFFFF" text-anchor="middle">135T CNC</text>

      <rect x="810" y="400" width="190" height="62" rx="31" fill="#1B2430" stroke="#2C3A4A"/>
      <text x="905" y="440" fill="#FFFFFF" text-anchor="middle">±0.1mm</text>
    </g>

    <text x="92" y="560" fill="#8A929B" font-size="26" font-weight="400">www.msaddi.com  •  +963 944 244 604</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(OUT);
console.log("Wrote", OUT);
