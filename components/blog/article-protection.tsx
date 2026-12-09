"use client";

import { useEffect } from "react";

/**
 * Lightweight, honest content protection for article bodies.
 *
 * It does NOT block text selection (that would hurt accessibility, translation
 * and ordinary reading — and would not stop scrapers, which read the HTML
 * source directly). Instead it:
 *   - appends a source + copyright line to any text copied from the article,
 *     so every copy stays attributed to MSADDI.EST;
 *   - blocks right-click "save image" and drag-saving on article images
 *     (the schematic diagrams and the cover), which are our own work.
 *
 * AI search crawlers are intentionally unaffected — this runs only in the
 * browser and never changes the server-rendered HTML that search engines read.
 */
export default function ArticleProtection({
  copyLabel,
  pdfLabel,
}: {
  copyLabel: string;
  /** When set (article has a downloadable guide), copied text also points to the on-page #download anchor, so the reader lands on the article to get the PDF. */
  pdfLabel?: string;
}) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".article-body");
    if (!root) return;

    const onCopy = (e: ClipboardEvent) => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) return;
      const node = sel.anchorNode;
      const el = node && node.nodeType === 1 ? (node as HTMLElement) : node?.parentElement;
      if (!el || !root.contains(el)) return;
      const text = sel.toString();
      if (!text.trim()) return;
      const pageUrl = window.location.origin + window.location.pathname;
      let attribution = `\n\n— ${copyLabel} ${pageUrl}`;
      if (pdfLabel) attribution += `\n${pdfLabel} ${pageUrl}#download`;
      e.clipboardData?.setData("text/plain", text + attribution);
      e.preventDefault();
    };

    const blockImage = (e: Event) => {
      if ((e.target as HTMLElement)?.tagName === "IMG") e.preventDefault();
    };

    document.addEventListener("copy", onCopy);
    root.addEventListener("contextmenu", blockImage);
    root.addEventListener("dragstart", blockImage);
    return () => {
      document.removeEventListener("copy", onCopy);
      root.removeEventListener("contextmenu", blockImage);
      root.removeEventListener("dragstart", blockImage);
    };
  }, [copyLabel, pdfLabel]);

  return null;
}
