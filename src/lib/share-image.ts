/**
 * The picture for link previews (CLAUDE.md D48), 1200 x 630. JPEG, because not
 * every preview accepts AVIF or WebP.
 */
import { getImage } from 'astro:assets';
import { images } from '../data/images';

export const SHARE_WIDTH = 1200;
export const SHARE_HEIGHT = 630;

/** Absolute address of the picture; the home page photo unless told otherwise. */
export async function shareImage(src: ImageMetadata = images.hero.src): Promise<string> {
  const image = await getImage({ src, width: SHARE_WIDTH, height: SHARE_HEIGHT, fit: 'cover', format: 'jpg', quality: 75 });
  return new URL(image.src, import.meta.env.SITE).href;
}
