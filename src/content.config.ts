import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/** Blog posts (CLAUDE.md D45). The ID is the file name, which is the URL's slug. */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** On the cards, and the page's meta description: under 160 characters. */
      description: z.string().max(160),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: image(),
      /** Empty if the photo is only decoration. */
      heroAlt: z.string(),
      /** Each tag gets a page at /category/<tag>/. */
      tags: z.array(z.string()).min(1),
      /** Shown after the body. */
      video: z.object({ src: z.url(), title: z.string() }).optional(),
    }),
});

export const collections = { blog };
