'use client';

/**
 * Motion Components (SSR-safe)
 *
 * Re-exports Framer Motion directly so `motion.*` elements render on the server.
 *
 * Previously these were `next/dynamic` imports with `ssr: false`, which dropped
 * ALL animated content (headings, hero copy, service cards, every section) from
 * the server-rendered HTML — invisible to crawlers/social, no server-painted
 * LCP, and layout shift on hydration. Framer Motion's `motion.*` elements are
 * SSR-compatible: the server emits the element with its children and `initial`
 * styles, and entrance animations still run on the client after hydration.
 *
 * Every consumer imports `{ motion }`, so only that (and `AnimatePresence`) is
 * exported.
 */

export { motion, AnimatePresence } from 'framer-motion';
