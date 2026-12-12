// i18n schema-parity guard.
//
// English (`en`) is the canonical schema and the deepMerge fallback base
// (see i18n/request.ts). Because any key a locale is missing silently falls
// back to English, schema drift is invisible at runtime: renamed or stale
// keys render English while the translated text sits orphaned, and the build
// still passes. This guard makes that drift fail loudly instead.
//
// For every locale file it asserts two things against the matching `en` file:
//   1. No ORPHAN keys — every key the locale defines must exist in `en`.
//      (A key absent from `en` is never read by the app: it is stale or a
//      rename whose canonical sibling is missing. Either way it is dead.)
//   2. No SHAPE collisions — at every shared path the value must be the same
//      kind (object / array / leaf). An object where `en` expects a leaf is
//      what throws next-intl's INSUFFICIENT_PATH during static generation.
//
// A locale may legitimately OMIT keys or whole files (SEO locales ship a
// partial set and fall back to English by design), so missing keys are not
// flagged — only keys that exist but should not, and shape mismatches.
//
// Run: `npm run check:i18n` (also runs automatically as `prebuild`).

import { readFileSync, readdirSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'locales');
const EN = 'en';
const NAMES = [
  'common', 'home', 'services', 'services-details',
  'about', 'contact', 'privacy', 'terms', 'seo', 'blog',
];

const load = (loc, name) => JSON.parse(readFileSync(join(ROOT, loc, name + '.json'), 'utf8'));
const kind = (v) => (Array.isArray(v) ? 'array' : v && typeof v === 'object' ? 'object' : 'leaf');

function check(en, loc, path, orphans, collisions, missing) {
  for (const k of Object.keys(en)) {
    const p = path ? `${path}.${k}` : k;
    if (!(loc && typeof loc === 'object' && !Array.isArray(loc) && k in loc)) {
      missing.push(p);
    }
  }
  for (const k of Object.keys(loc)) {
    const p = path ? `${path}.${k}` : k;
    if (!(en && typeof en === 'object' && !Array.isArray(en) && k in en)) {
      orphans.push(p);
      continue;
    }
    if (kind(en[k]) !== kind(loc[k])) {
      collisions.push(`${p}: en=${kind(en[k])} locale=${kind(loc[k])}`);
    } else if (kind(en[k]) === 'object') {
      check(en[k], loc[k], p, orphans, collisions, missing);
    }
  }
}

const locales = readdirSync(ROOT).filter((d) => d !== EN);
let violations = 0;

for (const loc of locales) {
  for (const name of NAMES) {
    if (!existsSync(join(ROOT, loc, name + '.json'))) continue;
    let en;
    try {
      en = load(EN, name);
    } catch {
      continue;
    }
    const orphans = [];
    const collisions = [];
    const missing = [];
    check(en, load(loc, name), '', orphans, collisions, missing);
    if (orphans.length || collisions.length || missing.length) {
      violations += orphans.length + collisions.length + missing.length;
      console.error(`\n✖ ${loc}/${name}.json`);
      orphans.forEach((o) => console.error(`    orphan key (absent from en): ${o}`));
      missing.forEach((m) => console.error(`    missing key (present in en): ${m}`));
      collisions.forEach((c) => console.error(`    shape collision: ${c}`));
    }
  }
}

if (violations) {
  console.error(
    `\ni18n parity FAILED: ${violations} violation(s). ` +
      `Every locale key must exist in en with the same shape. ` +
      `Remove stale/renamed keys or align them to the en schema.\n`,
  );
  process.exit(1);
}

console.log('i18n parity OK: all locale keys exist in en with matching shapes.');
