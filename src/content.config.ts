import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * Blog posts. The ID is the file name, which is the live URL's slug.
 *
 * Excerpts are stored rather than generated (CLAUDE.md D22): "Useful links" has
 * one on /articles/ and another in the archives, both verbatim.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    category: z.string(),
    author: z.string(),
    /** On /articles/. */
    excerpt: z.string(),
    /** On the category and author pages. */
    excerptArchive: z.string(),
    /** Position in every list: both posts have the same date. */
    order: z.number(),
    /** The separator in the body spans the column instead of being short. */
    wideRule: z.boolean().default(false),
    /** Shown after the body. */
    video: z.object({ src: z.url(), title: z.string() }).optional(),
  }),
});

export const collections = { blog };
