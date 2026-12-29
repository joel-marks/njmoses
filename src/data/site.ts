/**
 * Site-wide content: the chrome's copy and links.
 *
 * Every visible string here is verbatim from reference/html/ (CLAUDE.md rule
 * 1). The changes are the site's own copyright year (D14) and the end of the
 * copyright line (D39, D60).
 */
import type { NavItem } from '../components/chrome/PrimaryNav.astro';

/** For metadata and the logo's alt text only (CLAUDE.md D5). */
export const SITE_NAME = 'NJMoses Coaching';
export const SITE_LOCALE = 'en-GB';

/**
 * The public key of this site's OpenSendForm form, from docs/form-snippet.html.
 * This is the only place the code has it (CLAUDE.md D18). Not a secret: it is
 * in the page's HTML.
 */
export const OPENSENDFORM_FORM_ID = 'osf_c8f09d4ba93f0e2d499a4c46930be4cf';

export const OPENSENDFORM_URL = 'https://app.opensendform.com';

/** The form's section on the home page. /contact/ redirects to it (D43). */
export const CONTACT_ID = 'contact';
export const CONTACT_PATH = `/#${CONTACT_ID}`;
export const SUCCESS_PATH = '/success/';
/** Linked only in the footer (D60). */
export const PRIVACY_PATH = '/privacy/';
export const PROFILE_PATH = '/profile/';
export const ARTICLES_PATH = '/articles/';
export const AUTHOR_PATH = '/author/njmoses/';

/** The author of every post, and a sentence from /profile/ for the author box (D45). */
export const AUTHOR_NAME = 'Nicolette Moses';
export const AUTHOR_BIO =
  'Using the skills acquired through training as an Integral Coach®, clients can expect to engage in a holistic tailor-made coaching experience from Nicolette.';

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Profile', href: PROFILE_PATH },
  { label: 'Articles', href: ARTICLES_PATH },
  { label: 'Testimonials', href: '/testimonials/' },
  { label: 'Contact', href: CONTACT_PATH },
];

/** Accessible names; not visible text. */
export const MENU_LABEL = 'Menu';
export const TOP_LABEL = 'Back to top';

/** The number is the client's only current one (D56). The email address is plain text, as on the live site. */
export const footerContact = {
  company: 'Nicolette J Moses Consulting (Pty) Ltd',
  phone: { label: '+44 7304 019530', e164: '+447304019530' },
  email: 'njmoses@njmoses.com',
};

export const footerTags = [
  '#njmoses',
  '#thinkingpartner',
  '#integralcoaching',
  '#lifecoach',
  '#onlinecoach',
];

/**
 * The first year is derived at build time (D14). The photo credit is fixed
 * text. The line ends with the web services credit (D39), whose name is the
 * link below, and the privacy page (D60); the live site's hosting claim is gone (D40).
 */
export const copyright = `©${new Date().getFullYear()} | Cover image ©2024 Nina Swart | web services `;

export const webCredit = {
  name: 'Joel Marks',
  href: 'https://www.linkedin.com/in/joelbmarks/',
};

export const privacyLink = { name: 'Privacy', href: PRIVACY_PATH };
