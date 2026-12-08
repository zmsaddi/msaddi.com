import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { locales, defaultLocale } from "@/config/locales";

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

export interface ArticleData {
  /** Title from front-matter. */
  title: string;
  /** Short description / excerpt from front-matter. */
  description: string;
  /** Markdown body, with the leading H1 stripped (rendered from `title`). */
  content: string;
  /** Estimated reading time in minutes. */
  readTime: number;
  /** Locale actually used after English fallback. */
  locale: string;
}

function readFileFor(locale: string, slug: string): string | null {
  const file = path.join(CONTENT_DIR, locale, `${slug}.md`);
  try {
    return fs.readFileSync(file, "utf8");
  } catch {
    return null;
  }
}

/**
 * Load a localized article. Falls back to the English Markdown file when a
 * translation does not exist yet, so every locale always renders something.
 */
export function getArticle(locale: string, slug: string): ArticleData | null {
  let raw = readFileFor(locale, slug);
  let usedLocale = locale;
  if (raw === null && locale !== defaultLocale) {
    raw = readFileFor(defaultLocale, slug);
    usedLocale = defaultLocale;
  }
  if (raw === null) return null;

  const { data, content } = matter(raw);

  // Strip the first Markdown H1 — the title is rendered from front-matter so
  // the page has exactly one <h1>.
  const body = content.replace(/^﻿?\s*#\s+.*\r?\n+/, "").trim();

  const words = body.split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(1, Math.round(words / 200));

  return {
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    content: body,
    readTime,
    locale: usedLocale,
  };
}

/** True when a Markdown file for this exact locale exists on disk. */
function fileExists(locale: string, slug: string): boolean {
  try {
    return fs.existsSync(path.join(CONTENT_DIR, locale, `${slug}.md`));
  } catch {
    return false;
  }
}

/**
 * Whether an article renders for a locale: its own translation exists, or the
 * default-locale file exists to fall back to. Used to build pages, listings,
 * hreflang and sitemap entries only where there is real content — so a locale
 * with no translation yet simply has no page for that slug (no 404, no empty
 * alternate), and translations roll out per-slug as they are added.
 */
export function isArticleAvailable(locale: string, slug: string): boolean {
  return fileExists(locale, slug) || fileExists(defaultLocale, slug);
}

/** Locales in which the given article is available, in config order. */
export function availableLocales(slug: string): string[] {
  return (locales as readonly string[]).filter((l) => isArticleAvailable(l, slug));
}
