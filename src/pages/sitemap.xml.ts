/**
 * sitemap.xml, built from the page files and the posts, so a new page is listed
 * without anything to remember (CLAUDE.md D48). Redirects have no page file; a
 * 404 page would be left out.
 */
import type { APIRoute } from 'astro';
import { getPosts, postHref, tagHref } from '../lib/posts';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const pages = Object.keys(import.meta.glob('./**/*.astro'))
    .filter((file) => !file.includes('['))
    .map((file) => file.replace(/^\./, '').replace(/(index)?\.astro$/, ''))
    .map((path) => (path.endsWith('/') ? path : `${path}/`))
    .filter((path) => path !== '/404/');
  const paths = new Set([...pages, ...posts.map(postHref), ...posts.flatMap((post) => post.data.tags.map(tagHref))]);

  const urls = [...paths].sort().map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
