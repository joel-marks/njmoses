/*
 * Dev-only. Proves the built site says the same thing as the live site,
 * character for character (CLAUDE.md rule 1).
 *
 * It walks dist/ with the same walker scripts/extract-text.mjs used on
 * reference/html/, concatenates the visible text of each page, and compares.
 *
 * Run: npm run build && npm run verify-text
 *
 * What it normalises — and nothing else:
 *   - leading and trailing whitespace on each text node;
 *   - runs of space/tab/newline, which HTML itself collapses;
 *   - U+00A0 treated as a space, because the source has it as editor debris at
 *     the ends of paragraphs and around links. D2 sanctions dropping it: it
 *     protects every word, punctuation mark and quote but not whitespace.
 *
 * Entities, quote style, dashes and ellipses are compared exactly.
 *
 * Each page is compared three ways: text node by text node; paragraph by
 * paragraph (or list item), which also catches a space lost or gained next to a
 * link or bold word; and by browser title.
 *
 * Differences are expected only where a decision in CLAUDE.md put them there,
 * and each is declared in EXPECTED below with the decision that justifies it,
 * plus the copyright year (rule 1's one permitted content change).
 * Anything else is a failure.
 */
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { decode, load, walk } from './lib/text-walk.mjs';

const root = path.resolve(import.meta.dirname, '..');

/**
 * Reference slug → built page. Derived from scripts/pages.json (written by
 * `npm run discover`): the built page for `/a/b/` is `dist/a/b/index.html`.
 * Pages that are deliberately not rebuilt can be listed in SKIP.
 */
// Empty until a decision in CLAUDE.md says a page is not rebuilt.
const SKIP = new Set([]);
const PAGES = JSON.parse(await readFile(path.join(root, 'scripts/pages.json'), 'utf8'))
  .filter((p) => !SKIP.has(p.slug))
  .map((p) => ({
    slug: p.slug,
    dist: path.posix.join(new URL(p.url).pathname.replace(/^\//, ''), 'index.html'),
  }));

/**
 * Strings present on exactly one side, each with the decision that put it
 * there. `pages` limits an entry to those pages; without it, it applies
 * everywhere. `count` is how often it may appear on one page. Anything not
 * listed here is a real failure.
 */
const EXPECTED = {
  // Both lists start empty: each entry needs a decision in CLAUDE.md, and none
  // has been made for this site yet.
  /** In the build, not on the live site. */
  added: [],
  /** On the live site, not in the build. */
  removed: [],
};

/**
 * Rule 1's one permitted content change: the footer copyright year. In a line
 * carrying "©" or "Copyright", the first year is replaced with the current one
 * on both sides, so the rest of the line is still compared exactly. Only the
 * first: a later year on the same line (a photo credit, say) must not change.
 */
function currentYear(text) {
  if (!/©|copyright/i.test(text)) return text;
  return text.replace(/(?<!\d)(19|20)\d{2}(?!\d)/, String(new Date().getFullYear()));
}

function normalise(text) {
  return text.replace(/\u00a0/g, ' ').replace(/[ \t\r\n\f]+/g, ' ').trim();
}

async function parsePage(file) {
  const doc = load(await readFile(file, 'utf8'));
  const body = doc.querySelector('body') ?? doc;
  return {
    title: normalise(decode(doc.querySelector('title')?.text ?? '')),
    nodes: walk(body)
      .map((node) => normalise(node.text))
      .filter(Boolean),
    blocks: body
      .querySelectorAll('p, li')
      .filter((el) => !el.querySelector('p, li, div'))
      .map((el) => normalise(decode(el.innerHTML.replace(/<br[^>]*>/g, ' ').replace(/<[^>]+>/g, ''))))
      .filter(Boolean),
    running: normalise(
      decode(
        body.innerHTML
          .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
          .replace(/<\/?(p|li|ul|ol|div|h[1-6]|br|section|figure|figcaption|blockquote)\b[^>]*>/g, ' ')
          .replace(/<[^>]+>/g, ''),
      ),
    ),
  };
}

/** Multiset difference: what is in `a` but not in `b`, counting repeats. */
function missing(a, b) {
  const counts = new Map();
  for (const item of b) counts.set(item, (counts.get(item) ?? 0) + 1);
  const out = [];
  for (const item of a) {
    const n = counts.get(item) ?? 0;
    if (n > 0) counts.set(item, n - 1);
    else out.push(item);
  }
  return out;
}

const distDir = path.join(root, 'dist');
try {
  await readdir(distDir);
} catch {
  console.error('dist/ not found — run `npm run build` first.');
  process.exit(1);
}

let failures = 0;

/** Take the declared differences for this page out of a list, each up to its count. */
function withoutDeclared(list, declared, slug) {
  const left = new Map(
    declared.filter((d) => !d.pages || d.pages.includes(slug)).map((d) => [d.text, d.count]),
  );
  return list.filter((text) => {
    const n = left.get(text) ?? 0;
    if (n > 0) left.set(text, n - 1);
    return n === 0;
  });
}

for (const { slug, dist } of PAGES) {
  const live = await parsePage(path.join(root, 'reference/html', `${slug}.html`));
  const built = await parsePage(path.join(distDir, dist));
  const problems = [];

  // Node by node, after the declared differences and the copyright year.
  const liveNodes = live.nodes.map(currentYear);
  const builtNodes = built.nodes.map(currentYear);

  for (const t of withoutDeclared(missing(liveNodes, builtNodes), EXPECTED.removed, slug))
    problems.push(`live only : ${JSON.stringify(t)}`);
  for (const t of withoutDeclared(missing(builtNodes, liveNodes), EXPECTED.added, slug))
    problems.push(`built only: ${JSON.stringify(t)}`);

  // Paragraph by paragraph. Markup differs (a live <p> may be a built <h2> or
  // <figcaption>), so each live block must appear in the built page's running
  // text rather than in an identical element.
  const liveBlocks = live.blocks.map(currentYear);
  for (const t of withoutDeclared(liveBlocks, EXPECTED.removed, slug))
    if (!currentYear(built.running).includes(t)) problems.push(`spacing   : ${JSON.stringify(t)}`);

  if (live.title !== built.title)
    problems.push(`title     : ${JSON.stringify(live.title)} → ${JSON.stringify(built.title)}`);

  if (problems.length === 0) {
    console.log(`✓ ${slug.slice(0, 60).padEnd(60)} ${String(built.nodes.length).padStart(4)} text nodes`);
    continue;
  }

  failures += 1;
  console.log(`✗ ${slug}`);
  for (const p of problems) console.log(`    ${p}`);
}

// The reference also checked here that its author archive redirects. That is
// specific to that site; add redirect checks if a decision here creates one.

if (failures) {
  console.error(`\n${failures} page(s) differ from the live site.`);
  process.exit(1);
}

console.log(`\nAll ${PAGES.length} pages match the live site's text.`);
