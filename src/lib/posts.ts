/** Shared post helpers for /articles/, the archives, the posts and the sidebar. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** In the live site's order. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => a.data.order - b.data.order);
}

export const postHref = (post: Post) => `/${post.id}/`;

/** "Nov 19, 2024", as WordPress formats it. */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
