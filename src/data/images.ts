/**
 * Every content image on the site, with the alt text written under CLAUDE.md
 * D3 and listed in docs/alt-text-review.md for the client to sign off.
 *
 * Filenames are the originals from wp-content/uploads (CLAUDE.md rule 5), except
 * the portrait (D51) and the MCS badge (D54), which Joel supplied.
 */
import hero from '../assets/images/4785d0b3-c6e3-455c-9e54-08d43100300f.jpg';
import badges from '../assets/images/ICF.png';
import badgeMcs from '../assets/images/icf-mcs-mentor-coach-specialization-acc-level.png';
import portrait from '../assets/images/nicolette-moses-portrait.jpeg';

export const images = {
  portrait: {
    src: portrait,
    alt: 'Nicolette Moses, smiling, wearing glasses and a green and white leaf-patterned shirt, one hand raised to her face.',
  },
  badges: {
    src: badges,
    alt: 'Certified Integral Coach, New Ventures West, through 2020. ICF Member, International Coaching Federation. ICF ACC, Associate Certified Coach.',
  },
  /** The fourth badge, beside the strip of three (D54). */
  badgeMcs: {
    src: badgeMcs,
    alt: 'ICF MCS, Mentor Coach Specialization, ACC Level. ICF Credentials & Standards.',
  },

  /* Decorative: the trees behind the home page title. */
  hero: { src: hero, alt: '' },
} as const;
