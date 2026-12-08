import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.msaddi.com"),
  title: {
    default: "MSADDI.EST - Metal Fabrication Syria | Laser Cutting Services Aleppo",
    template: "%s | MSADDI.EST Metal Fabrication",
  },
  description: "MSADDI.EST - Leading metal fabrication company in Syria. Professional laser cutting up to 40mm, CNC bending 135T/3200mm, custom sheet metal solutions. 60+ years serving construction, automotive & industrial sectors in Aleppo.",
  keywords: ["sheet metal fabrication Syria", "laser cutting services Aleppo", "metal fabrication Syria", "CNC bending", "laser cutting 40mm", "6000x2500mm laser cutting", "135T press brake", "industrial metal fabrication", "stainless steel cutting", "aluminum fabrication", "flanging dishing Syria", "tank head manufacturing", "custom metal parts", "MSADDI Aleppo"],
  authors: [{ name: "MSADDI.EST" }],
  creator: "MSADDI.EST",
  publisher: "MSADDI.EST",
  alternates: {
    canonical: "https://www.msaddi.com/en",
    languages: {
      'en': 'https://www.msaddi.com/en',
      'ar': 'https://www.msaddi.com/ar',
      'tr': 'https://www.msaddi.com/tr',
      'fr': 'https://www.msaddi.com/fr',
      'de': 'https://www.msaddi.com/de',
      'es': 'https://www.msaddi.com/es',
      'it': 'https://www.msaddi.com/it',
      'pt': 'https://www.msaddi.com/pt',
      'nl': 'https://www.msaddi.com/nl',
      'x-default': 'https://www.msaddi.com/en',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.msaddi.com",
    siteName: "MSADDI.EST Metal Fabrication",
    title: "MSADDI.EST - Metal Fabrication Syria | Laser Cutting Services",
    description: "Professional metal fabrication in Syria. Laser cutting up to 40mm, CNC bending 135T/3200mm, custom sheet metal solutions. Serving Aleppo & Middle East since 1960.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MSADDI.EST - Metal Fabrication & Laser Cutting Services Syria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MSADDI.EST - Metal Fabrication Syria | Laser Cutting Services",
    description: "Professional metal fabrication in Syria. Laser cutting up to 40mm, CNC bending 135T/3200mm, custom sheet metal solutions. Serving Aleppo & Middle East since 1960.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16.png", type: "image/png", sizes: "16x16" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

// The <html>/<body> tags are rendered in app/[locale]/layout.tsx, where the
// active locale is known, so lang/dir are set in the server HTML (required for
// correct hreflang signals and first-paint RTL). This root layout only carries
// global metadata and the global stylesheet.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}