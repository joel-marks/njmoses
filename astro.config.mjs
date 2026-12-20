// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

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

  vite: { plugins: [tailwindcss()] },
});
