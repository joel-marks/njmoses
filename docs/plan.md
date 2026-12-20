# Plan

Planned 2026-12-20. CLAUDE.md wins where the two disagree. "The reference" is ss_homepage. Token values are in [design-tokens.md](design-tokens.md). Joel answered the questions on 2026-12-20. Sprint 1 built the foundation and the home page.

Contents: [capture notes](#capture-notes), [pages](#pages), [components](#components), [header and footer](#header-and-footer), [icons](#icons), [embeds](#embeds), [contact form](#contact-form), [URL map](#url-map), [decisions D1 to D14](#decisions-d1-to-d14), [checking the text](#checking-the-text), [build order](#build-order), [Joel's answers](#joels-answers).

## Capture notes

Captured 2026-12-20. Ten pages; see [inventory.md](inventory.md). Problems are in [../ISSUES.md](../ISSUES.md).

### Site name

- `<title>`: "NJMoses Coaching" (home: "NJMoses Coaching | Coaching and Integral Leadership"; other pages: "Page | NJMoses Coaching").
- Logo alt text: "NJMoses Coaching".
- The logo artwork itself reads "N J Moses Consulting", and the company is "Nicolette J Moses Consulting (Pty) Ltd".

### Forms

**Contact** (`/contact/`): hand-written HTML (Bootstrap classes) in a Divi Code module, not a form plugin. Service: Un-static Forms. `POST` to a placeholder endpoint, so it does not work.

| Label | Control | Placeholder | `name` | Required |
| --- | --- | --- | --- | --- |
| Name | text | "Please enter your name" | none | no |
| Email | email, with an envelope icon | "Email" | none | no |
| Message | textarea, 8 rows | none | `inputMessage` | no |

Button: "Send". Below it: "(Powered by Un-static Forms)". No CAPTCHA or honeypot.

**Search** (both posts and both archives): the WordPress search block, label and button "Search".

### Embeds

All on `/useful-links/`:

- YouTube: `youtube.com/embed/0g7ARarFNnw` (Elizabeth Gilbert, Acumen Academy).
- WordPress embed: Sarafina Magazine, "A Conversation with Nicolette Moses".
- WordPress embed: ideas.ted.com, "The 7 types of rest that every person needs" (hidden; only the link shows).

No maps, booking or newsletter. No analytics or cookie banner found.

### Fonts

Loaded at run time from `fonts.googleapis.com`.

| Family | Use | Weights rendered | Weights requested |
| --- | --- | --- | --- |
| Cinzel | headings | 500 | 400 to 900 |
| Inter | body and navigation | 400, 500, 600, 700 (italic is synthesised) | 100 to 900 |

Also `ETmodules` (Divi icon font, home page) and Font Awesome 6.7.2 from `use.fontawesome.com` (envelope icon on the form).

### Platform

- WordPress 7.2; Divi 4.27.4 with a child theme, "Divi Child" 1.0.0.
- Font Awesome official plugin (inferred from its stylesheet IDs and uploads folder). No other plugin assets appear in the HTML.
- Bootstrap 4.6.2 CSS from jsDelivr, on every page.
- Divi scripts: smooth scroll (on every page), FitVids, Salvattore, Easy Pie Chart.

### In-page anchors

No page links to a real anchor. The only fragment link is `#respond` on the two posts, and its target does not exist.

### Header and mobile menu

No top bar. The header is the logo and five links: Home, Profile, Articles, Testimonials, Contact.

- **981px and wider:** fixed. 80px tall at the top; once scrolled it shrinks to 54px, the logo shrinks and the shadow deepens. The current page's link is `#6666e2`.
- **980px and narrower:** not sticky; it scrolls away with the page. A hamburger on the right opens a dropdown of the five links under the header, with a 3px `#2ea3f2` top border. The open menu scrolls with the page.
- A Divi back-to-top button appears at the right-hand edge after scrolling.

## Pages

Every page has the same header, footer and back-to-top button.

| Page | Sections, top to bottom | Components |
| --- | --- | --- |
| `/` | 1. Photo with title | `HeroImage` |
| | 2. Purple band: four rows, heading left (2/5), text right (3/5) | `Section`, `Row`, `SectionHeading`, `Prose` |
| | 3. Dark band: portrait (1/4), large quote (3/4) | `TextImageSection` |
| | 4. Four steps, then "Let's start" | `Section`, `FeatureItem`, `Button` |
| | 5. Purple band: large quote and name | `Section`, `TestimonialCard` |
| | 6. Grey: "Hello, let me introduce my work" | `Section`, `SectionHeading`, `Prose` |
| | 7. Certification badges | `Section`, Astro `Image` |
| | 8. Dark band: "Call +27…", "Get in touch" | `Section`, `SectionHeading`, `Button` |
| `/profile/` | Title; name left (2/5), text and lists right (3/5) | `Section`, `Row`, `SectionHeading`, `Prose` |
| `/articles/` | Title; two outlined cards on a three-column grid | `Section`, `PostTeaserList`, `PostTeaser` |
| `/testimonials/` | Centred title; two columns of two testimonials | `Section`, `Row`, `Col`, `TestimonialCard` |
| `/contact/` | Title, intro, form at 60% width | `Section`, `Prose`, `ContactForm`, `FormField` |
| `/success/` | Title, two paragraphs, "Articles" button | `Section`, `Prose`, `Button` |
| Unlocking Wellness post | Title, meta line, body; sidebar on the right | `PostLayout`, `PostMeta`, `Prose`, `RecentPosts` |
| `/useful-links/` | The same, plus two link cards and a video (D31) | as above, plus `LinkCard` and `VideoEmbed` |
| `/category/coaching/` | Sidebar on the left; posts as a plain list | `ArchiveLayout`, `PostTeaserList`, `PostMeta`, `RecentPosts` |
| `/author/njmoses/` | Identical to the category page except for the browser title | as above |

Below 981px the sidebar goes under the content, as on the live site.

## Components

**5 REUSE, 18 ADAPT, 6 NEW.** Ten reference components are not needed.

### REUSE as is

`Container`, `Row`, `Col`, `ArrowCircle`, `BackToTop`.

### ADAPT

| Component | Changes |
| --- | --- |
| `BaseLayout` | This site's logo, fonts, favicon and theme colour. No top bar or masthead |
| `PostLayout` | Plain title and meta line, no colour band. Sidebar. No previous/next links or related posts: the live site has none |
| `StickyHeader` | No `bar` slot and no hiding. Adds the shrink from 80px to 54px |
| `SiteHeader` | Logo left, nav right, full width, as ss_refindyourway has it |
| `MobileNav` | All five links in the panel. No contact list and no link beside the hamburger. White panel with a 3px top border |
| `PrimaryNav` | Inter 600 at 15px, not uppercase. Keeps the 2px underline (D8) |
| `SiteFooter` | Contact block and hashtags in two columns, then the copyright strip. No link lists |
| `Section` | Backgrounds: white, subtle, accent, dark. Adds the taller band padding |
| `SectionHeading` | One face, Cinzel 500, so the `title` face goes. New colours and sizes |
| `Button` | 3px corners instead of a pill. Two sizes. Purple, plus blue for "Send" |
| `Prose` | 18px text with 34px between paragraphs. A looser line height for testimonials |
| `TextImageSection` | Dark background, rounded portrait with shadow, 1/4 and 3/4 columns, image first on phones |
| `FeatureItem` | A short line above the title instead of a marker beside it (D27) |
| `PostTeaser` | `outline`: 1px border, date at body size, no "read more". `plain`: larger title and full meta line |
| `PostTeaserList` | 60px gap. Cards keep their own height, as on the live site |
| `TestimonialCard` | `band` (large quote on purple) and `plain` (text, then bold name). No quote mark. Keeps the live line breaks |
| `ContactForm` | Label left and field right from 981px. Goes to `/success/` after sending. "Send" on the left |
| `FormField` | Visible labels instead of hidden ones |

### NEW

| Component | Why the reference has nothing suitable |
| --- | --- |
| `HeroImage` | Full-width photo with gradient and one centred title. The earlier site's `Hero` is a two-column text and image block |
| `PostMeta` | "by Nicolette Moses \| date \| Coaching", on posts and archives |
| `RecentPosts` | The sidebar's two post links, with the dividing rule |
| `ArchiveLayout` | One layout for the category and author pages, which are the same |
| `LinkCard` | Static replacement for an embed |
| `VideoEmbed` | The YouTube iframe, 16:9, lazy, with a title |

### Not needed

`TopContactBar`, `Masthead`, `PostNav`, `RelatedPosts`, `ServiceCard`, `TestimonialGrid`, `LogoRow`, `QuoteMark`, `Panel`, `OffsetPanel`.

### Supporting files

- **Copied:** `global.css` (body weight 400 here), `osf.css`, `.nojekyll`.
- **Copied with this site's values:** `tokens.css`, `astro.config.mjs`, `content.config.ts`, `lib/posts.ts`, `data/site.ts`, `data/images.ts`, `scripts/make-favicon.mjs`, `scripts/verify-arrows.mjs`.
- **Not copied:** `lib/markdown-fixes.mjs`. It undoes an unwanted autolink, and here the bare URLs are links on the live site too.

## Header and footer

### Header

| Decision | Desktop, 981px and up | Below 981px |
| --- | --- | --- |
| D7 sticky | The live header is already fixed | The live one scrolls away; sticky here (D33) |
| D8 active item | Live shows colour only; add the underline | The same, in the panel |
| D9 shadow | Live has both shadows; use its values | Same |
| D10 anchors | `--nav-h` is the shrunk height, 54px | Same |
| D13 back to top | Replaces Divi's grey tab at the right-hand edge | Same; the footer reserves its height |

**Shrinking without layout shift.** The sticky shell keeps a fixed 80px in the page. Only the white bar inside it goes from 80px to 54px, so the content never moves. The empty strip under the shrunk bar lets clicks through. The change is instant under reduced motion.

**Mobile menu.** The same five links, under the bar, with Escape to close and focus returned to the button. It stays open while the page scrolls, and scrolls inside itself on short screens. The hidden "Select Page" label is replaced by the button's accessible name, "Menu".

### Footer

- Verbatim and not linked, as on the live site. Links for phone and email are suggested in client-signoff.md.
- The line becomes "©[year] | Carbon neutral hosting | Cover image ©2024 Nina Swart". Only the first year is computed at build time. The photo credit is fixed text.
- "Carbon neutral hosting" describes the old host. It stays verbatim and is raised in client-signoff.md.

## Icons

**Font Awesome is used once:** `fa-envelope`, in the grey box before the Email field on `/contact/`. It is left out. The label already says "Email", and the field then matches the other two.

The other icons come from Divi's own font, not Font Awesome:

| Where | Glyph | Replacement |
| --- | --- | --- |
| Home, "Interview" | speech bubble | a short CSS line (D27) |
| Home, "Sessions" | two speech bubbles | the same |
| Home, "Plan" | puzzle piece | the same |
| Home, "Re-check" | pencil and square | the same |
| Every page, menu button | hamburger | CSS bars, from `MobileNav` |
| Every page, back to top | chevron | CSS arrow, from `ArrowCircle` |

## Embeds

All on `/useful-links/` (D31). The two articles become a `LinkCard`: an ordinary outlined link with no script, iframe or third-party request. In the post each is a plain Markdown link on its own line; `src/lib/link-cards.mjs` turns those two addresses into cards, styled in `Prose.astro`, so there is no `LinkCard.astro`. The video stays an iframe.

| Embed | On the live page | Rebuilt as | Address |
| --- | --- | --- | --- |
| Sarafina Magazine | Card with title, photo, excerpt and site name | "A Conversation with Nicolette Moses", "Sarafina Magazine" | the article |
| TED | Link only; the card never appears | "The 7 types of rest that every person needs" | ideas.ted.com, unchanged; it redirects to ted.com and works |
| YouTube | Video player | iframe with `loading="lazy"` and the title "Elizabeth Gilbert on Distinguishing Between Hobbies, Jobs, Careers, & Vocation \| Acumen Academy" | `https://www.youtube-nocookie.com/embed/0g7ARarFNnw` |

The wording comes from the embeds themselves. The photo and excerpt are left out, because they belong to Sarafina Magazine and are not in the site's media library.

## Contact form

Rebuilt with OpenSendForm, reusing the reference's `ContactForm`.

| Label | `name` | Type | Placeholder | Required |
| --- | --- | --- | --- | --- |
| Name | `name` | text | "Please enter your name" | yes |
| Email | `email` | email | "Email" | yes |
| Message | `message` | textarea, 8 rows | none | yes |

- The button is "Send". Labels and placeholders are the live ones. Fields are not required on the live site; requiring them prevents empty messages.
- **Redirect:** `osf.js` v0.2.1 has no redirect setting. It sends an `osf:success` event, so a small custom element around the form listens for it and opens `/success/`. The script's own confirmation is hidden, so it does not flash first. Error messages still show.
- **Without JavaScript** the form posts to OpenSendForm, which shows its own confirmation page.
- **Turnstile:** `osf.js` gets the site key from OpenSendForm. No Turnstile key goes in this repo.

**Joel supplies or sets up:**

1. Done: a new OpenSendForm form for this client, and its public key, in `OPENSENDFORM_FORM_ID` in `src/data/site.ts`. The snippet has `email` and `message` only; the rebuilt form also sends `name`.
2. The delivery address. The site suggests `njmoses@njmoses.com`.
3. Allowed origins: `https://njmoses.com`, plus a localhost address if local testing is wanted.
4. Turnstile switched on for that form, with njmoses.com as an allowed hostname.
5. Optional: a redirect to `https://njmoses.com/success/` for visitors without JavaScript, if OpenSendForm supports it.

## URL map

Static output, no `base`, `trailingSlash: 'always'`, `build.format: 'directory'`.

| Live URL | File |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/profile/` | `src/pages/profile.astro` |
| `/articles/` | `src/pages/articles.astro` |
| `/testimonials/` | `src/pages/testimonials.astro` |
| `/contact/` | `src/pages/contact.astro` |
| `/success/` | `src/pages/success.astro` |
| `/unlocking-wellness-in-the-entertainment-industry-the-transformative-power-of-coaching/` | `src/pages/[post].astro`, from `src/content/blog/` + the same name + `.md` |
| `/useful-links/` | `src/pages/[post].astro`, from `src/content/blog/useful-links.md` |
| `/category/coaching/` | `src/pages/category/coaching.astro` |
| `/author/njmoses/` | `src/pages/author/njmoses.astro` |

| Address | What happens |
| --- | --- |
| `/contact/Un-static%20Forms` | Already a 404. The link that leads there goes (D29). No redirect |
| `/?s=…` (search) | Shows the home page. The search box goes (D28) |
| `…/#respond` | Opens the post. The "0 comments" link goes (D28) |
| `/feed/`, `/wp-sitemap.xml`, `/wp-content/uploads/…` | Not kept, as on the reference |

### Search and comments

| Item | Static options | Decision (D28) |
| --- | --- | --- |
| Search box, on posts and archives | Drop it; link to an outside search engine; add a search library | Drop it. The site has two posts, and the sidebar lists both |
| "0 comments" and `#respond` | Drop both; keep the words without a link | Drop both, with the separator before them. There is no comment form to go to |

### Blog collection

- Schema: `title`, `pubDate`, `category`, `author`, `excerpt`, `excerptArchive`. "Useful links" has a different excerpt on `/articles/` and in the archives, so both are stored verbatim.
- Both posts have the same date. An explicit `order` field keeps "Unlocking Wellness" first.

## Decisions D1 to D14

| | Applies | Note |
| --- | --- | --- |
| D1 Type scale | as written | The live sizes never shrink, which breaks words on phones |
| D2 Clean Markdown | as written | Two posts. Also covers blank paragraphs on `/profile/` |
| D3 Alt text | as written | See alt-text-review.md |
| D4 Small-text contrast | **with a change** | Purple grounds that carry small white text darken too (D26) |
| D5 Site name | as written | |
| D6 Favicon | **with a change** | There is no symbol in the logo, so the "N" is used (D32) |
| D7 Sticky nav | as written | Changes the phone layout (D33). Desktop also shrinks (D17) |
| D8 Active item | as written | Adds an underline to the live colour |
| D9 Nav shadow | as written | With the live shadow values |
| D10 Anchor offsets | as written | Only the skip link uses it: the site has no working anchor |
| D11 Section spacing | **with a change** | Inner pages as written. The home hero is a photo with its own height, not a padded section |
| D12 Card padding | as written | The article cards already have 19px |
| D13 Back to top | as written | Replaces Divi's button |
| D14 Copyright year | as written | First year only |

None is dropped.

## Checking the text

`verify-text` fails on any difference that is not declared. It checks the pages that have a source file and lists the rest as skipped (D24). "all" and "home" are in its EXPECTED list; each later page adds its own, with the decision behind it:

| Pages | Live only | Build only |
| --- | --- | --- |
| all | "Select Page" | "Skip to content" |
| home | four icon-font letters, including `v`, `w` and `l` | |
| contact | "(Powered by", "Un-static Forms", ")" and the whole line (D29) | |
| posts | "0 comments", one "\|" and the whole meta line (D28) | |
| posts and archives | "Search", twice (D28) | |
| archives | | the hidden heading (D36) |
| useful-links | | "Sarafina Magazine" (D31) |

When a whole line is declared, the script no longer compares the rest of that line as a block. Its remaining words are still compared one by one.

## Build order

One PR per step. Every step ends with `npm run build`, `npm run verify-text` and a screenshot comparison with `reference/screenshots/` at 390, 768 and 1440px. Joel tests locally before anything is merged.

**Done in sprint 1** (`build/foundation-home`): steps 1 to 3, and the favicon from step 7.

| Step | Work | Model | Files | Extra checks |
| --- | --- | --- | --- | --- |
| 1 | Scaffold: config, tokens, fonts, base styles, scripts | Sonnet | `astro.config.mjs`, `src/styles/*`, `src/data/*`, `src/layouts/BaseLayout.astro`, `scripts/verify-text.mjs` | `npm run check`; no request to Google; no hex outside `tokens.css` |
| 2 | Header, mobile menu, footer, back to top | Opus | `src/components/chrome/*`, `src/components/content/ArrowCircle.astro`, `scripts/verify-arrows.mjs` | 980 and 981px; keyboard; reduced motion; no layout shift |
| 3 | Layout and content components, then the home page | Opus | `src/components/layout/*`, `src/components/content/*`, `src/components/cards/TestimonialCard.astro`, `src/pages/index.astro` | No sideways scroll at 320 and 390px; hero contrast |
| 4 | Profile, Testimonials, Success | Sonnet | three files in `src/pages/` | |
| 5 | Blog: collection, posts, articles, archives | Sonnet; Opus for `LinkCard` and the sidebar | `src/content.config.ts`, `src/content/blog/*`, `src/lib/posts.ts`, `src/components/blog/*`, `src/components/cards/*`, `src/layouts/*`, `src/pages/*` | All links; both excerpts |
| 6 | Contact form | Opus | `src/components/form/*`, `src/styles/osf.css`, `src/pages/contact.astro` | Success, error and no-JavaScript paths against a stubbed service |
| 7 | Favicon, metadata, alt text, sign-off documents | Sonnet | `public/*`, `scripts/make-favicon.mjs`, `docs/*`, `ISSUES.md` | Full `verify-text` pass; accessibility review |
| 8 | Launch check, with Joel: one real form message | Opus | none | All ten URLs and the form on the live domain |

## Joel's answers

Answered 2026-12-20. The decisions are in CLAUDE.md; this is the index.

| Question | Answer | Decision |
| --- | --- | --- |
| Q1 | Out of scope. Joel handles it | none |
| Q2 Site name in metadata | "NJMoses Coaching" | D5 |
| Q3 Search and comments | Dropped | D28 |
| Q4 Sticky header on phones | Yes, shrinking to 54px | D33 |
| Q5 OpenSendForm | Supplied by Joel on 2026-12-20: [form-snippet.html](form-snippet.html), and `OPENSENDFORM_FORM_ID` in `src/data/site.ts` | D18 |
| Q6 "(Powered by Un-static Forms)" | Removed | D29 |
| Q7 Tell the client that the form has never worked | Yes, now | none; Joel tells her |
| Q8 Originals of the images | All four are saved in `src/assets/images/`. Ask the client for a larger hero photo | none |
| Q9 Alt text | The proposals in [alt-text-review.md](alt-text-review.md) | D3 |
| Q10 Darker purple | Yes | D26 |
| Q11 Step icons | A short CSS line | D27 |
| Q12 Hero overlay | Unchanged | D34 |
| Q13 Heading face | Unchanged; two bold lines become headings | D35 |
| Q14 Reading width | 60ch, line height 1.6 | D30 |
| Q15 Embeds | Link cards for Sarafina Magazine and TED; YouTube stays an iframe | D31 |
| Q16 Favicon | White "N" on purple | D32 |
| Q17 Hidden archive headings | Yes | D36 |
| Inter 500 | Not loaded | D25 |
