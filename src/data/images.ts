/**
 * Every content image on the site, with the alt text written under CLAUDE.md
 * D3 and listed in docs/alt-text-review.md for the client to sign off.
 *
 * Filenames are the originals from wp-content/uploads (CLAUDE.md rule 5).
 */
import hero from '../assets/images/4785d0b3-c6e3-455c-9e54-08d43100300f.jpg';
import badges from '../assets/images/ICF.png';
import portrait from '../assets/images/WhatsApp-Image-2024-09-04-at-09.40.34.jpeg';

export const images = {
  portrait: {
    src: portrait,
    alt: 'Nicolette Moses, smiling, wearing glasses and a red scarf, resting her head on one hand.',
  },
  badges: {
    src: badges,
    alt: 'Certified Integral Coach, New Ventures West, through 2020. ICF Member, International Coaching Federation. ICF ACC, Associate Certified Coach.',
  },

  /* Decorative: the trees behind the home page title. */
  hero: { src: hero, alt: '' },
} as const;
