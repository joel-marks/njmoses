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
 * Only pages with a source file in src/pages are checked; the rest are listed as
 * skipped. A live page in MOVED is compared as part of the page its text now
 * lives on, and its own address must redirect there.
 *
 * Differences are expected only where a decision in CLAUDE.md put them there,
 * and each is declared in EXPECTED below with the decision that justifies it,
 * plus the copyright year (rule 1's one permitted content change).
 * Anything else is a failure.
 */
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { decode, load, walk } from './lib/text-walk.mjs';

const root = path.resolve(import.meta.dirname, '..');

/**
 * Every live page (scripts/pages.json, written by `npm run discover`), with the
 * built file for it: `/a/b/` is `dist/a/b/index.html`.
 */
const ALL = JSON.parse(await readFile(path.join(root, 'scripts/pages.json'), 'utf8')).map((p) => {
  const route = new URL(p.url).pathname.replace(/^\/|\/$/g, '');
  return { slug: p.slug, route, dist: path.posix.join(route, 'index.html') };
});

/**
 * Does the project have a source file for this page? Either a file of its own
 * in src/pages/, or a post in the collection plus the route that renders it.
 * Asking the source, not dist/, means a page that exists but failed to build
 * is an error rather than a skip.
 */
function hasSource(route) {
  const src = (...p) => existsSync(path.join(root, 'src', ...p));
  if (route === '') return src('pages/index.astro');
  return (
    src('pages', `${route}.astro`) ||
    src('pages', route, 'index.astro') ||
    // Built from the posts' tags.
    (route.startsWith('category/') && src('pages/category/[tag].astro')) ||
    (src('pages/[post].astro') && src('content/blog', `${route}.md`))
  );
}

/**
 * Live pages whose text is now on another page, and the address they redirect
 * to: the contact form is a section of the home page (D43).
 */
const MOVED = { contact: { to: 'home', target: '/#contact' } };

const PAGES = ALL.filter((p) => hasSource(p.route) && !MOVED[p.slug]);
const SKIPPED = ALL.filter((p) => !hasSource(p.route) && !MOVED[p.slug]);

const POSTS = ['unlocking-wellness-in-the-entertainment-industry-the-transformative-power-of-coaching', 'useful-links'];
const ARCHIVES = ['category-coaching', 'author-njmoses'];

/** Testimonials: name and role are two lines, without the dash and comma between them (D47). */
const PEOPLE = [
  { name: 'Ben Pienaar', role: 'Theatre Maker', page: 'testimonials' },
  { name: 'Carla Tsampiras', role: 'Associate Professor, UCT', page: 'testimonials' },
  { name: 'Gillian Mitchell', role: 'Consultant', page: 'testimonials' },
  { name: 'Amanda Guma', role: 'Dance Maker', page: 'testimonials' },
  { name: 'Cas le Hane', role: 'Owner of Meeting Directors international MDi', page: 'home' },
];
const LISTS = ['articles', ...ARCHIVES];

const YEAR = new Date().getFullYear();

/** The live excerpts, and the live meta line, that the blog cards replace (D45). */
const LONG_EXCERPT =
  'The entertainment industry, known for its creativity and artistry, also comes with unique challenges. From emotionally demanding roles to the intense pressures of performance, professionals in this field often face significant stress that goes beyond the typical job...';
const LINKS_EXCERPT =
  'Here are some links to external sites that you might find helpful. A Conversation with Nicolette Moses The 7 types of rest that every person needs...';
const META_LINE = 'by Nicolette Moses | Nov 19, 2024 | Coaching';

/**
 * Strings present on exactly one side, each with the decision that put it
 * there. `pages` limits an entry to those pages; without it, it applies
 * everywhere. `count` is how often it may appear on one page. Anything not
 * listed here is a real failure.
 */
const EXPECTED = {
  /** In the build, not on the live site. */
  added: [
    ...PEOPLE.flatMap(({ name, role, page }) => [name, role].map((text) => ({ text, count: 1, pages: [page] }))),
    // The footer's last line without the hosting claim (D40) and with the web
    // services credit, whose name is a link and so its own text node (D39).
    { text: `©${YEAR} | Cover image ©2024 Nina Swart | web services`, count: 1 },
    { text: 'Joel Marks', count: 1 },
    // The link to the privacy page, and the separator before it (D60).
    { text: '|', count: 1 },
    { text: 'Privacy', count: 1 },
    // Headings for screen readers over the sections without a visible title (D48).
    ...['What I offer', 'About me', 'How it works', 'What a client says', 'My credentials and memberships'].map((text) => ({ text, count: 1, pages: ['home'] })),
    // The contact section (D43).
    { text: 'Tell me a little about what you’re looking for. Your message comes straight to me, and I’ll reply as soon as I can.', count: 1, pages: ['home'] },
    // The embed code's notice about personal details (D58).
    { text: 'We will use your details to respond to your message. Our form system normally deletes its copy once the message has been delivered.', count: 1, pages: ['home'] },
    // The embed code's line for visitors without JavaScript (D57).
    { text: 'This form needs JavaScript.', count: 1, pages: ['home'] },
    // The footer's phone number (D56).
    { text: '+44 7304 019530', count: 1 },
    // The keyboard skip link (D10).
    { text: 'Skip to content', count: 1 },
    // Cards: reading time, the short excerpt, and a separator on /articles/,
    // where the live cards have only the date (D45). The archives' headings
    // take the place of the same words in the live meta lines.
    { text: '3 min read', count: 1, pages: [...LISTS, POSTS[0]] },
    { text: '1 min read', count: 1, pages: [...LISTS, POSTS[1]] },
    { text: 'The entertainment industry, known for its creativity and artistry, also comes with unique challenges.', count: 1, pages: LISTS },
    { text: 'Some useful links to resources from around the internet.', count: 1, pages: ARCHIVES },
    { text: '|', count: 3, pages: ['articles'] },
    // The credit line without nxtwell (D46), crediting the new photo (D52).
    { text: 'Author: Nicolette Moses | Image credit: Yunuen Zempoaltecatl, Pexels.', count: 1, pages: [POSTS[0]] },
    // Under each post: author box, neighbouring post, contact band (D45). The
    // two long sentences are from /profile/ and the home page.
    { text: 'Nicolette Moses', count: 1, pages: POSTS },
    { text: 'Using the skills acquired through training as an Integral Coach®, clients can expect to engage in a holistic tailor-made coaching experience from Nicolette.', count: 1, pages: POSTS },
    { text: 'Read Nicolette’s profile', count: 1, pages: POSTS },
    { text: 'Previous article', count: 1, pages: [POSTS[0]] },
    { text: 'Next article', count: 1, pages: [POSTS[1]] },
    { text: 'Work with Nicolette', count: 1, pages: POSTS },
    { text: 'My coaching programme offers individuals and teams support to understand their circumstances, overcome their problems, and progress toward their goals and dreams.', count: 1, pages: POSTS },
    { text: 'Get in touch', count: 1, pages: POSTS },
    // The link card's site name, which the live page shows inside an iframe (D31).
    { text: 'Sarafina Magazine', count: 1, pages: ['useful-links'] },
  ],
  /** On the live site, not in the build. */
  removed: [
    ...PEOPLE.map(({ name, role, page }) => ({ text: `— ${name}, ${role}`, count: 1, pages: [page] })),
    // The footer's last line as the live site has it (D39, D40).
    { text: `©${YEAR} | Carbon neutral hosting | Cover image ©2024 Nina Swart`, count: 1 },
    // The footer's old phone numbers, and its paragraph as a whole (D56).
    { text: 'Nicolette J Moses Consulting (Pty) Ltd +27 83 256 1104 (ZA - WhatsApp) +44 79 4959 6409 (UK) njmoses@njmoses.com', count: 1 },
    { text: '+27 83 256 1104 (ZA - WhatsApp)', count: 1 },
    { text: '+44 79 4959 6409 (UK)', count: 1 },
    // Hidden label of Divi's mobile menu (D19).
    { text: 'Select Page', count: 1 },
    // Letters of the icon font above the four steps (D19, D27).
    { text: 'v', count: 1, pages: ['home'] },
    { text: 'w', count: 1, pages: ['home'] },
    { text: '\u{e102}', count: 1, pages: ['home'] },
    { text: 'l', count: 1, pages: ['home'] },
    // The form is OpenSendForm's snippet, which asks for no name (D53).
    { text: 'Name', count: 1, pages: ['home'] },
    // The line crediting the old form service (D29): its three text nodes, and
    // the line as a whole.
    { text: '(Powered by', count: 1, pages: ['home'] },
    { text: 'Un-static Forms', count: 1, pages: ['home'] },
    { text: ')', count: 1, pages: ['home'] },
    { text: '(Powered by Un-static Forms)', count: 1, pages: ['home'] },
    // One contact section (D43): the Contact page's heading. "Get in touch", the
    // live button to the form, is now the section's heading.
    { text: 'Contact', count: 1, pages: ['home'] },
    // The contact section's new copy, which is about the form only (D43, D56).
    { text: 'Call +27 83 256 1104', count: 1, pages: ['home'] },
    { text: 'or drop me a line using the contact form', count: 2, pages: ['home'] },
    { text: 'Please drop me a line using the form below. It will go directly to my email and I’ll respond as soon as I can.', count: 2, pages: ['home'] },
    // Comments and the separator before them (D28), and the meta line as a whole.
    { text: '0 comments', count: 1, pages: POSTS },
    { text: '|', count: 1, pages: POSTS },
    { text: 'by Nicolette Moses | Nov 19, 2024 | Coaching | 0 comments', count: 1, pages: POSTS },
    // The mention of nxtwell in the credit line (D46): its text nodes, and the
    // line as a whole.
    { text: 'Author: Nicolette Moses | Also posted on', count: 1, pages: [POSTS[0]] },
    { text: 'nxtwell.com', count: 1, pages: [POSTS[0]] },
    { text: '| Image credit, Unspash.', count: 1, pages: [POSTS[0]] },
    { text: 'Author: Nicolette Moses | Also posted on nxtwell.com | Image credit, Unspash.', count: 1, pages: [POSTS[0]] },
    // The sidebar's link to the page itself; the link to the other post is now
    // the previous or next link (D45). The archives' sidebar had both.
    { text: 'Unlocking Wellness in the Entertainment Industry: The Transformative Power of Coaching', count: 1, pages: [POSTS[0], ...ARCHIVES] },
    { text: 'Useful links', count: 1, pages: [POSTS[1], ...ARCHIVES] },
    // The long excerpts, and the author and category on every card (D45).
    { text: LONG_EXCERPT, count: 1, pages: LISTS },
    { text: LINKS_EXCERPT, count: 1, pages: ARCHIVES },
    { text: META_LINE, count: 2, pages: ARCHIVES },
    { text: 'by', count: 2, pages: ARCHIVES },
    { text: '|', count: 2, pages: ARCHIVES },
    { text: 'Nicolette Moses', count: 2, pages: ['category-coaching'] },
    { text: 'Coaching', count: 1, pages: ['category-coaching'] },
    { text: 'Nicolette Moses', count: 1, pages: ['author-njmoses'] },
    { text: 'Coaching', count: 2, pages: ['author-njmoses'] },
    // The search box's label and button (D28).
    { text: 'Search', count: 2, pages: [...POSTS, ...ARCHIVES] },
  ],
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
  if (!existsSync(path.join(distDir, dist))) {
    failures += 1;
    console.log(`✗ ${slug}\n    has a source file but was not built: dist/${dist}`);
    continue;
  }
  const live = await parsePage(path.join(root, 'reference/html', `${slug}.html`));
  for (const [from, { to }] of Object.entries(MOVED)) {
    if (to !== slug) continue;
    // Everything on the moved page that is not also on this one (the chrome).
    const moved = await parsePage(path.join(root, 'reference/html', `${from}.html`));
    live.nodes.push(...missing(moved.nodes, live.nodes));
    live.blocks.push(...missing(moved.blocks, live.blocks));
  }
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
  // Two live testimonials have the name in the same paragraph as the quote: the
  // rest of the paragraph is compared, and PEOPLE covers the name.
  const names = PEOPLE.filter((p) => p.page === slug).map((p) => ` — ${p.name}, ${p.role}`);
  const liveBlocks = live.blocks
    .map(currentYear)
    .map((block) => names.reduce((text, name) => (text.endsWith(name) ? text.slice(0, -name.length) : text), block));
  for (const t of withoutDeclared(liveBlocks, EXPECTED.removed, slug))
    if (!built.running.includes(t)) problems.push(`spacing   : ${JSON.stringify(t)}`);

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

for (const [slug, { to, target }] of Object.entries(MOVED)) {
  const { dist } = ALL.find((p) => p.slug === slug);
  const file = path.join(distDir, dist);
  const html = existsSync(file) ? await readFile(file, 'utf8') : '';
  const ok = html.includes(`http-equiv="refresh" content="0;url=${target}"`);
  if (!ok) failures += 1;
  console.log(`${ok ? '✓' : '✗'} ${slug.padEnd(60)} text on ${to}, ${ok ? 'redirects' : 'DOES NOT REDIRECT'} to ${target}`);
}

for (const { slug } of SKIPPED) console.log(`- ${slug.slice(0, 60).padEnd(60)} skipped: not built yet`);

if (PAGES.length === 0) {
  console.error('\nNothing to check: no live page has a source file in src/pages.');
  process.exit(1);
}

if (failures) {
  console.error(`\n${failures} page(s) differ from the live site.`);
  process.exit(1);
}

console.log(
  `\n${PAGES.length + Object.keys(MOVED).length} of ${ALL.length} pages checked, all match the live site's text.` +
    (SKIPPED.length ? ` ${SKIPPED.length} skipped.` : ''),
);
