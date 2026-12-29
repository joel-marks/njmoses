/*
 * Dev-only. Checks the built site in dist/ (CLAUDE.md D48, D49): metadata,
 * headings, structured data, links, redirects and images. Then, in a browser,
 * sideways scroll at 320px and layout shift while the page loads and scrolls.
 *
 * Run: npm run build && npm run verify-site
 */
import http from 'node:http';
import { createReadStream, existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';
import { chromium } from 'playwright';
import { ORIGIN } from './site.mjs';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const files = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.join(entry.parentPath, entry.name));

const problems = [];
const fail = (where, what) => problems.push(`${where}: ${what}`);

const pages = new Map();
const redirects = new Map();
for (const file of files(dist).filter((f) => f.endsWith('.html'))) {
  const route = `/${path.relative(dist, file).replace(/index\.html$/, '')}`;
  const doc = parse(readFileSync(file, 'utf8'));
  const refresh = doc.querySelector('meta[http-equiv="refresh"]')?.getAttribute('content');
  if (refresh) redirects.set(route, refresh.replace(/^.*?url=/, ''));
  else pages.set(route, doc);
}

/** Does an address on this site lead to a file, and its fragment to an element? */
function resolve(href, from, seen = 0) {
  const url = new URL(href, new URL(from, ORIGIN));
  if (url.origin !== ORIGIN) return true;
  const route = decodeURIComponent(url.pathname);
  if (redirects.has(route)) return seen < 5 && resolve(redirects.get(route), route, seen + 1);
  if (pages.has(route)) return !url.hash || Boolean(pages.get(route).getElementById(url.hash.slice(1)));
  const file = path.join(dist, route);
  return existsSync(file) && statSync(file).isFile();
}

const seenTitles = new Map();
const seenDescriptions = new Map();
let links = 0;
for (const [route, doc] of pages) {
  const meta = (name) => doc.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.getAttribute('content');

  const title = doc.querySelector('title')?.text.trim();
  const description = meta('description');
  for (const [what, value, seen] of [['title', title, seenTitles], ['description', description, seenDescriptions]]) {
    if (!value) fail(route, `no ${what}`);
    else if (seen.has(value)) fail(route, `same ${what} as ${seen.get(value)}`);
    seen.set(value, route);
  }
  if (description?.length > 160) fail(route, `description is ${description.length} characters`);
  if (doc.querySelector('link[rel="canonical"]')?.getAttribute('href') !== ORIGIN + route) fail(route, 'canonical is wrong');
  for (const name of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type', 'twitter:card', 'twitter:image'])
    if (!meta(name)) fail(route, `no ${name}`);
  if (meta('og:image') && !resolve(meta('og:image'), route)) fail(route, 'og:image does not exist');

  const levels = doc.querySelectorAll('h1, h2, h3, h4, h5, h6').map((h) => Number(h.tagName[1]));
  if (levels.filter((level) => level === 1).length !== 1) fail(route, `${levels.filter((l) => l === 1).length} <h1>s`);
  if (levels[0] !== 1) fail(route, 'the first heading is not the <h1>');
  levels.forEach((level, i) => i && level > levels[i - 1] + 1 && fail(route, `heading order jumps from h${levels[i - 1]} to h${level}`));

  const ids = doc.querySelectorAll('[id]').map((el) => el.id);
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) fail(route, `id "${id}" is used twice`);
  for (const el of doc.querySelectorAll('[aria-labelledby]'))
    if (!ids.includes(el.getAttribute('aria-labelledby'))) fail(route, `aria-labelledby "${el.getAttribute('aria-labelledby')}" has no target`);
  for (const section of doc.querySelectorAll('main section'))
    if (!section.getAttribute('aria-labelledby')) fail(route, 'a section has no heading wired to it');

  const types = [];
  for (const script of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const data = JSON.parse(script.textContent);
      types.push(...(data['@graph'] ?? [data]).map((node) => node['@type']));
    } catch {
      fail(route, 'JSON-LD does not parse');
    }
  }
  const wanted = ['/', '/profile/'].includes(route)
    ? ['ProfessionalService', 'Person']
    : existsSync(path.join(root, 'src/content/blog', `${route.slice(1, -1)}.md`)) ? ['BlogPosting'] : [];
  if (types.join() !== wanted.join()) fail(route, `JSON-LD is [${types}], expected [${wanted}]`);

  for (const img of doc.querySelectorAll('img'))
  {
    const name = img.getAttribute('src').split('/').pop();
    if (img.getAttribute('alt') === undefined) fail(route, `${name} has no alt attribute`);
    if (!img.getAttribute('width') || !img.getAttribute('height')) fail(route, `${name} has no width and height`);
    const sources = img.closest('picture')?.querySelectorAll('source') ?? [];
    if (sources.map((s) => s.getAttribute('type')).join() !== 'image/avif,image/webp') fail(route, `${name} is not AVIF and WebP`);
    if (sources.some((s) => !s.getAttribute('sizes') || !/ \d+w/.test(s.getAttribute('srcset')))) fail(route, `${name} is not responsive`);
    const lazy = img.getAttribute('loading') === 'lazy';
    const hero = img.getAttribute('fetchpriority') === 'high';
    if (lazy === (hero || Boolean(img.closest('header')))) fail(route, `${name}: ${lazy ? 'the hero and logo must not be lazy' : 'must be lazy'}`);
  }
  if (doc.querySelectorAll('img[fetchpriority="high"]').length > 1) fail(route, 'more than one hero image');

  const targets = doc
    .querySelectorAll('[href], [src]')
    .flatMap((el) => [el.getAttribute('href'), el.getAttribute('src')])
    .concat(doc.querySelectorAll('[srcset]').flatMap((el) => el.getAttribute('srcset').split(',').map((s) => s.trim().split(/\s+/)[0])))
    .filter((href) => href && !/^(mailto|tel|data):/.test(href));
  links += targets.length;
  for (const href of targets) if (!resolve(href, route)) fail(route, `broken link ${href}`);
}
for (const [from, to] of redirects) if (!resolve(to, from)) fail(from, `redirect to ${to} does not resolve`);

const sitemap = [...readFileSync(path.join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const expected = [...pages.keys()].filter((route) => !route.startsWith('/404')).map((route) => ORIGIN + route);
if (sitemap.toSorted().join() !== expected.toSorted().join()) fail('sitemap.xml', `lists ${sitemap.length} pages, expected ${expected.length}`);
if (!readFileSync(path.join(dist, 'robots.txt'), 'utf8').includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) fail('robots.txt', 'does not point to the sitemap');

// openSendForm's inline script must stay exactly as they wrote it, colours included (D58).
const ours = (text) => text.replace(/<script is:inline>\n\/\/ openSendForm starter:[\s\S]*?<\/script>/g, '');
for (const file of files(path.join(root, 'src')).filter((f) => /\.(astro|css|ts|mjs)$/.test(f) && !f.endsWith('tokens.css')))
  if (/#[0-9a-f]{3,8}\b(?![\w-])/i.test(ours(readFileSync(file, 'utf8')).replace(/&#\w+;/g, ''))) fail(path.relative(root, file), 'raw hex colour');

// --- In a browser.
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let file = path.join(dist, decodeURIComponent(req.url.split('?')[0]));
  if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((done) => server.listen(0, done));
const base = `http://localhost:${server.address().port}`;
const browser = await chromium.launch();
await Promise.all(
  [320, 1440].map(async (width) => {
    // Pages of one width share a tab, one after the other: layout shift is
    // timing-sensitive, so the machine is not flooded.
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.route((url) => url.origin !== base, (route) => route.abort());
    await page.addInitScript(() => {
      window.shift = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) window.shift += entry.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    for (const route of pages.keys()) {
      await page.goto(base + route, { waitUntil: 'load' });
      const { overflow, shift } = await page.evaluate(async () => {
        await document.fonts.ready;
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo({ top: y, behavior: 'instant' });
          await new Promise((done) => setTimeout(done, 40));
        }
        return { overflow: document.documentElement.scrollWidth - innerWidth, shift: window.shift };
      });
      if (overflow > 0) fail(route, `scrolls sideways by ${overflow}px at ${width}px`);
      if (shift > 0.01) fail(route, `layout shift ${shift.toFixed(3)} at ${width}px`);
    }
  }),
);
await browser.close();
server.close();

for (const problem of problems) console.log(`✗ ${problem}`);
console.log(
  problems.length
    ? `\n${problems.length} problem(s).`
    : `✓ ${pages.size} pages, ${links} links and files, ${redirects.size} redirect(s): metadata, headings, links, images and layout are in order.`,
);
process.exit(problems.length ? 1 : 0);
