/**
 * Blog / "Industrial Knowledge" catalog — single source of truth for the
 * non-translated post metadata (slug, publish date, related service, image,
 * optional download).
 *
 * Article bodies are Markdown files under `content/blog/<locale>/<slug>.md`
 * (with YAML front-matter for title/description). The loader lives in
 * `lib/blog.ts`. Keeping the structural metadata here keeps the listing page,
 * the article page, generateStaticParams and the sitemap in sync from one
 * place.
 */

export interface BlogDownload {
  /** Served path under /public, e.g. "/downloads/guide.pdf". */
  file: string;
  /** Language of the document (BCP-47-ish), used for the download label. */
  lang: string;
}

export interface BlogPostMeta {
  /** URL slug — must match the Markdown file name. */
  slug: string;
  /** ISO date published (YYYY-MM-DD). */
  date: string;
  /** Related service slug for the internal link / schema relation. */
  service?: string;
  /** Article image (served path under /public). */
  image: string;
  /** Optional downloadable resource attached to the article. */
  download?: BlogDownload;
}

// Newest first — this is the order shown on the knowledge-hub index.
// Publish dates are spread across 2026 (Jan–Oct) so the hub reads as an
// established library rather than a single same-day drop.
export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "how-to-choose-stainless-steel",
    date: "2026-12-09",
    service: "custom-fabrication",
    image: "/images/blog/covers/how-to-choose-stainless-steel.webp",
    download: {
      file: "/downloads/msaddi-stainless-steel-guide-ar.pdf",
      lang: "ar",
    },
  },
  {
    slug: "sheet-metal-beginner-glossary",
    date: "2026-10-19",
    service: "custom-fabrication",
    image: "/images/blog/covers/sheet-metal-beginner-glossary.webp",
  },
  {
    slug: "read-simple-engineering-drawing",
    date: "2026-10-06",
    service: "custom-fabrication",
    image: "/images/blog/covers/read-simple-engineering-drawing.webp",
  },
  {
    slug: "welding-vs-bolts",
    date: "2026-09-23",
    service: "custom-fabrication",
    image: "/images/blog/covers/welding-vs-bolts.webp",
  },
  {
    slug: "why-bent-parts-differ",
    date: "2026-09-10",
    service: "cnc-bending",
    image: "/images/blog/covers/why-bent-parts-differ.webp",
  },
  {
    slug: "sheet-metal-enclosure-design",
    date: "2026-08-28",
    service: "cnc-bending",
    image: "/images/blog/covers/sheet-metal-enclosure-design.webp",
  },
  {
    slug: "why-stainless-steel-rusts",
    date: "2026-08-15",
    service: "custom-fabrication",
    image: "/images/blog/covers/why-stainless-steel-rusts.webp",
  },
  {
    slug: "sheet-metal-distortion",
    date: "2026-08-02",
    service: "custom-fabrication",
    image: "/images/demo/service-custom-fabrication-demo.webp",
  },
  {
    slug: "sheet-metal-stiffness",
    date: "2026-07-20",
    service: "cnc-bending",
    image: "/images/demo/service-cnc-bending-demo.webp",
  },
  {
    slug: "metal-measurement-mistakes",
    date: "2026-07-07",
    service: "custom-fabrication",
    image: "/images/demo/service-custom-fabrication-demo.webp",
  },
  {
    slug: "stainless-steel-seven-facts",
    date: "2026-06-24",
    service: "custom-fabrication",
    image: "/images/demo/service-custom-fabrication-demo.webp",
  },
  {
    slug: "first-sheet-metal-part",
    date: "2026-06-11",
    service: "custom-fabrication",
    image: "/images/demo/service-custom-fabrication-demo.webp",
  },
  {
    slug: "simple-sheet-metal-design",
    date: "2026-05-29",
    service: "cnc-bending",
    image: "/images/demo/service-cnc-bending-demo.webp",
  },
  {
    slug: "cad-to-real-sheet-metal",
    date: "2026-05-16",
    service: "cnc-bending",
    image: "/images/blog/covers/cad-to-real-sheet-metal.webp",
  },
  {
    slug: "sheet-metal-inspection-checklist",
    date: "2026-05-03",
    service: "custom-fabrication",
    image: "/images/blog/covers/sheet-metal-inspection-checklist.webp",
  },
  {
    slug: "sheet-metal-cost-saving",
    date: "2026-04-20",
    service: "laser-cutting",
    image: "/images/blog/covers/sheet-metal-cost-saving.webp",
  },
  {
    slug: "sheet-metal-file-checklist",
    date: "2026-04-07",
    service: "laser-cutting",
    image: "/images/blog/covers/sheet-metal-file-checklist.webp",
  },
  {
    slug: "sheet-metal-design-mistakes",
    date: "2026-03-25",
    service: "cnc-bending",
    image: "/images/demo/service-cnc-bending-demo.webp",
  },
  {
    slug: "stainless-steel-304-vs-316",
    date: "2026-03-12",
    service: "custom-fabrication",
    image: "/images/blog/covers/stainless-steel-304-vs-316.webp",
  },
  {
    slug: "flanging-and-dishing-explained",
    date: "2026-02-27",
    service: "flanging-dishing",
    image: "/images/demo/service-flanging-dishing-demo.webp",
  },
  {
    slug: "cnc-metal-bending-basics",
    date: "2026-02-14",
    service: "cnc-bending",
    image: "/images/blog/covers/cnc-metal-bending-basics.webp",
  },
  {
    slug: "sheet-metal-thickness-guide",
    date: "2026-02-01",
    service: "cnc-bending",
    image: "/images/blog/covers/sheet-metal-thickness-guide.webp",
  },
  {
    slug: "laser-vs-plasma-vs-waterjet",
    date: "2026-01-19",
    service: "laser-cutting",
    image: "/images/blog/covers/laser-vs-plasma-vs-waterjet.webp",
  },
  {
    slug: "what-is-laser-cutting",
    date: "2026-01-06",
    service: "laser-cutting",
    image: "/images/blog/covers/what-is-laser-cutting.webp",
  },
];

export const BLOG_SLUGS = BLOG_POSTS.map((p) => p.slug);

export function getBlogPost(slug: string): BlogPostMeta | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
