// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import { linkCards } from './src/lib/link-cards.mjs';

/** @type {['latin', 'latin-ext']} */
const subsets = ['latin', 'latin-ext'];

// Static site on GitHub Pages at the apex domain: no `base`.
// `trailingSlash: 'always'` + `build.format: 'directory'` reproduce the live
// WordPress URLs exactly (docs/plan.md, "URL map").
export default defineConfig({
  site: 'https://njmoses.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,

  // Old addresses, as static pages that forward at once (CLAUDE.md D43).
  redirects: { '/contact/': '/#contact' },

  // Fonts are downloaded and served from this origin at build time, with no
  // runtime request to Google (CLAUDE.md, locked stack). Weights are only those
  // the live site actually renders (docs/design-tokens.md §3, CLAUDE.md D25).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Cinzel',
      cssVariable: '--font-heading-face',
      weights: [500],
      styles: ['normal'],
      subsets,
      fallbacks: ['ui-serif', 'Georgia', 'serif'],
      display: 'swap',
    },
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-body-face',
      weights: [400, 600, 700],
      styles: ['normal'],
      subsets,
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      display: 'swap',
    },
  ],

  // GFM stays on (CLAUDE.md, locked stack).
  markdown: { processor: satteri({ hastPlugins: [linkCards()] }) },

  vite: { plugins: [tailwindcss()] },
});
