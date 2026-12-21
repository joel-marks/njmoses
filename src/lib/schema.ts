/**
 * schema.org data (CLAUDE.md D48). Only facts that are on the site: there is no
 * street address, so none is given.
 */
import { getImage } from 'astro:assets';
import { images } from '../data/images';
import { AUTHOR_NAME, PROFILE_PATH, SITE_LOCALE, SITE_NAME, footerContact } from '../data/site';
import { postHref, type Post } from './posts';

type Node = Record<string, unknown>;

const url = (path: string) => new URL(path, import.meta.env.SITE).href;
const PERSON_ID = url('/#person');
const SERVICE_ID = url('/#service');

/** "+27 83 256 1104 (ZA - WhatsApp)" without the note. */
const telephone = footerContact.phones.map((phone) => phone.replace(/\s*\(.*$/, ''));

async function person(): Promise<Node> {
  const portrait = await getImage({ src: images.portrait.src, width: images.portrait.src.width, format: 'jpg' });
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: AUTHOR_NAME,
    jobTitle: 'Integral Coach',
    url: url(PROFILE_PATH),
    image: url(portrait.src),
    worksFor: { '@id': SERVICE_ID },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: 'Associate Certified Coach (ACC)',
      recognizedBy: { '@type': 'Organization', name: 'International Coaching Federation' },
    },
    knowsAbout: ['Personal development', 'Leadership development', 'Grief and loss', 'Group facilitation', 'One-to-One coaching'],
  };
}

/** The business and Nicolette, on / and /profile/. */
export async function businessSchema(image: string): Promise<Node> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': SERVICE_ID,
        name: SITE_NAME,
        legalName: footerContact.company,
        url: url('/'),
        image,
        telephone,
        email: footerContact.email,
        founder: { '@id': PERSON_ID },
      },
      await person(),
    ],
  };
}

export function postSchema(post: Post, image: string): Node {
  const { title, description, pubDate, updatedDate, tags } = post.data;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image,
    datePublished: pubDate.toISOString(),
    dateModified: (updatedDate ?? pubDate).toISOString(),
    inLanguage: SITE_LOCALE,
    keywords: tags,
    mainEntityOfPage: url(postHref(post)),
    author: { '@type': 'Person', '@id': PERSON_ID, name: AUTHOR_NAME, url: url(PROFILE_PATH) },
    publisher: { '@type': 'Organization', '@id': SERVICE_ID, name: SITE_NAME, url: url('/') },
  };
}
