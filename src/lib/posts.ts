/** Shared post helpers for the cards, the archives and the posts. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Newest first; posts of the same day by title. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog');
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.data.title.localeCompare(b.data.title),
  );
}

export const postHref = (post: Post) => `/${post.id}/`;

export const tagSlug = (tag: string) => tag.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const tagHref = (tag: string) => `/category/${tagSlug(tag)}/`;

/** "Nov 19, 2024", as WordPress formats it. */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

const WORDS_PER_MINUTE = 200;

/** "3 min read", from the words of the Markdown body without its addresses. */
export function readingTime(post: Post): string {
  const text = (post.body ?? '').replace(/\]\([^)]*\)|<https?:[^>]*>/g, ' ');
  const words = text.match(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/gu)?.length ?? 0;
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`;
}
