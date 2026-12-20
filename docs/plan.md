# Plan

Planned 2026-12-20. CLAUDE.md wins where the two disagree. "The reference" is ss_homepage. Token values are in [design-tokens.md](design-tokens.md). Nothing is built yet: the questions at the end come first.

Contents: [capture notes](#capture-notes), [pages](#pages), [components](#components), [header and footer](#header-and-footer), [icons](#icons), [embeds](#embeds), [contact form](#contact-form), [URL map](#url-map), [decisions D1 to D14](#decisions-d1-to-d14), [checking the text](#checking-the-text), [build order](#build-order), [questions for Joel](#questions-for-joel).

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

Every page has the same header, footer and back-to-top button. **Q** marks what depends on a question.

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
| `/useful-links/` | The same, plus three embeds (**Q15**) | as above, plus `LinkCard` |
| `/category/coaching/` | Sidebar on the left; posts as a plain list | `ArchiveLayout`, `PostTeaserList`, `PostMeta`, `RecentPosts` |
| `/author/njmoses/` | Identical to the category page except for the browser title | as above |

Below 981px the sidebar goes under the content, as on the live site.

## Components

**5 REUSE, 18 ADAPT, 5 NEW.** Ten reference components are not needed.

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
| `FeatureItem` | Marker above the title instead of beside it (**Q11**) |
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
| D7 sticky | The live header is already fixed | **The live one scrolls away. Recommendation: sticky (Q4)** |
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

**Font Awesome is used once:** `fa-envelope`, in the grey box before the Email field on `/contact/`. Recommendation: leave it out. The label already says "Email", and the field then matches the other two.

The other icons come from Divi's own font, not Font Awesome:

| Where | Glyph | Replacement |
| --- | --- | --- |
| Home, "Interview" | speech bubble | **Q11** |
| Home, "Sessions" | two speech bubbles | **Q11** |
| Home, "Plan" | puzzle piece | **Q11** |
| Home, "Re-check" | pencil and square | **Q11** |
| Every page, menu button | hamburger | CSS bars, from `MobileNav` |
| Every page, back to top | chevron | CSS arrow, from `ArrowCircle` |

## Embeds

All on `/useful-links/`. Each becomes a `LinkCard`: an ordinary outlined link with no script, iframe or third-party request.

| Embed | On the live page | Static version | Links to |
| --- | --- | --- | --- |
| Sarafina Magazine | Card with title, photo, excerpt and site name | "A Conversation with Nicolette Moses", "Sarafina Magazine" | the article |
| TED | Link only; the card never appears | "The 7 types of rest that every person needs" | ideas.ted.com, unchanged; it redirects to ted.com and works |
| YouTube | Video player | "Elizabeth Gilbert on Distinguishing Between Hobbies, Jobs, Careers, & Vocation \| Acumen Academy", "YouTube" | the video |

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

1. A new OpenSendForm form for this client, and its public key (`osf_…`).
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
| `www.njmoses.com` | GitHub Pages redirects it to the apex, as long as the `www` DNS record points to `joel-marks.github.io` (it does) |
| `/contact/Un-static%20Forms` | Already a 404. The link that leads there goes (**Q6**). No redirect |
| `/?s=…` (search) | Shows the home page. The search box goes (**Q3**) |
| `…/#respond` | Opens the post. The "0 comments" link goes (**Q3**) |
| `/feed/`, `/wp-sitemap.xml`, `/wp-content/uploads/…` | Not kept, as on the reference |

### Search and comments

| Item | Static options | Recommendation |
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
| D4 Small-text contrast | **with a change** | Purple grounds that carry small white text darken too (**Q10**) |
| D5 Site name | as written | Confirm in **Q2** |
| D6 Favicon | **with a change** | There is no symbol in the logo to crop (**Q16**) |
| D7 Sticky nav | as written | Changes the phone layout (**Q4**). Desktop also shrinks (D17) |
| D8 Active item | as written | Adds an underline to the live colour |
| D9 Nav shadow | as written | With the live shadow values |
| D10 Anchor offsets | as written | Only the skip link uses it: the site has no working anchor |
| D11 Section spacing | **with a change** | Inner pages as written. The home hero is a photo with its own height, not a padded section |
| D12 Card padding | as written | The article cards already have 19px |
| D13 Back to top | as written | Replaces Divi's button |
| D14 Copyright year | as written | First year only |

None is dropped.

## Checking the text

`verify-text` fails on any difference that is not declared. Its EXPECTED list will need these, each with the decision behind it:

| Pages | Live only | Build only |
| --- | --- | --- |
| all | "Select Page" | "Skip to content" |
| home | four icon-font letters, including `v`, `w` and `l` | |
| contact | "(Powered by", "Un-static Forms", ")" and the whole line (**Q6**) | |
| posts | "0 comments", one "\|" and the whole meta line (**Q3**) | |
| posts and archives | "Search", twice (**Q3**) | |
| archives | | the hidden heading (**Q17**) |
| useful-links | | "Sarafina Magazine", "YouTube" and the video title (**Q15**) |

When a whole line is declared, the script no longer compares the rest of that line as a block. Its remaining words are still compared one by one.

## Build order

One PR per step. Every step ends with `npm run build`, `npm run verify-text` and a screenshot comparison with `reference/screenshots/` at 390, 768 and 1440px. Until step 6, `verify-text` fails on pages that do not exist yet, so each step checks the pages built so far. Standing approval to merge needs a full pass, so **steps 1 to 5 either wait for Joel or go into one build branch that merges after step 6**. Recommendation: the build branch.

| Step | Work | Model | Files | Extra checks |
| --- | --- | --- | --- | --- |
| 1 | Scaffold: config, tokens, fonts, base styles, scripts | Sonnet | `astro.config.mjs`, `src/styles/*`, `src/data/*`, `src/layouts/BaseLayout.astro`, `scripts/verify-text.mjs` | `npm run check`; no request to Google; no hex outside `tokens.css` |
| 2 | Header, mobile menu, footer, back to top | Opus | `src/components/chrome/*`, `src/components/content/ArrowCircle.astro`, `scripts/verify-arrows.mjs` | 980 and 981px; keyboard; reduced motion; no layout shift |
| 3 | Layout and content components, then the home page | Opus | `src/components/layout/*`, `src/components/content/*`, `src/components/cards/TestimonialCard.astro`, `src/pages/index.astro` | No sideways scroll at 320 and 390px; hero contrast |
| 4 | Profile, Testimonials, Success | Sonnet | three files in `src/pages/` | |
| 5 | Blog: collection, posts, articles, archives | Sonnet; Opus for `LinkCard` and the sidebar | `src/content.config.ts`, `src/content/blog/*`, `src/lib/posts.ts`, `src/components/blog/*`, `src/components/cards/*`, `src/layouts/*`, `src/pages/*` | All links; both excerpts |
| 6 | Contact form | Opus | `src/components/form/*`, `src/styles/osf.css`, `src/pages/contact.astro` | Success, error and no-JavaScript paths against a stubbed service |
| 7 | Favicon, metadata, alt text, sign-off documents | Sonnet | `public/*`, `scripts/make-favicon.mjs`, `docs/*`, `ISSUES.md` | Full `verify-text` pass; accessibility review |
| 8 | Launch, with Joel: DNS, HTTPS, one real form message | Opus | none | Live check of all ten URLs, `www` and the form |

## Questions for Joel

Each has a recommended answer. "As recommended" is enough for any of them.

**Before anything else**

- **Q1. Did you mean to switch DNS already?** On 2026-12-20 the nameserver listed the old server (`96.127.186.146`) together with two GitHub Pages addresses for `njmoses.com`. GitHub has no site to show yet, so part of the visitors get a 404 or a certificate warning. *Recommended:* remove the GitHub A records until launch, point `www` back to the old server, and switch everything at once in step 8. At launch, keep the `mail` record: email for the domain is delivered to the old server.
- **Q7. Tell the client now that the contact form has never worked?** It posts to a placeholder address. *Recommended:* yes, now. People may think they have written to her. Until launch, the page could point to her email address.

**Needed to build**

- **Q2. Site name in metadata:** "NJMoses Coaching" (browser titles, logo alt text), "N J Moses Consulting" (logo artwork) or "Nicolette J Moses Consulting (Pty) Ltd" (footer)? *Recommended:* "NJMoses Coaching". It matches the titles, which stay verbatim, and what search engines already show.
- **Q3. Drop search and comments?** *Recommended:* yes, both, and record it in client-signoff.md. Search needs a server, there are only two posts, and there is no comment form.
- **Q4. Sticky header on phones?** The live one scrolls away. *Recommended:* sticky, shrinking to 54px. D7 asks for it, the menu stays within reach, and it matches your other two sites.
- **Q5. OpenSendForm:** can you create the form and send its key? The full list is under [Contact form](#contact-form). No Turnstile key is needed in the repo. *Recommended:* a new form, not a shared key, so messages reach the right person.
- **Q6. Remove "(Powered by Un-static Forms)"?** *Recommended:* yes. It will no longer be true, and it holds the broken link.

**Look**

- **Q10. Slightly darker purple behind small white text?** The bands and buttons are 3.87:1 and need 4.5:1. *Recommended:* yes, use the purple the site already has for the current menu item. The difference is barely visible.
- **Q11. The four step icons on the home page.** *Recommended:* a short CSS line in the same grey above each title. It adds no meaning of its own. Alternatives: the numbers 1 to 4, which imply a strict order, or permission to use an icon library for four icons, which is closest to the live look.
- **Q12. Does the hero need a stronger overlay?** *Recommended:* no. Keep the live gradient and text shadow. About 0.3% of the pixels behind the title fall below 3:1 on phones and tablets, and none from 981px up. Measure again in the build.
- **Q13. Heading face (reference D33).** There, blog headings changed font to match the page titles. *Recommended:* change nothing. Every heading here is already Cinzel. The two bold lines that act as headings in the Unlocking Wellness post become real headings but keep their look.
- **Q14. Reading width for posts (reference D34).** Post lines are 817px wide, about 94 characters, with tight 1.2 line spacing. *Recommended:* limit the post text to 60ch, about 680px and 78 characters, with line spacing 1.6. Titles and sidebar stay where they are. The reference's 68ch would still give about 89 characters here.
- **Q15. Link cards instead of embeds?** *Recommended:* yes. No third-party requests, so no cookie question. The cost is that the video no longer plays on the page.
- **Q16. Favicon.** *Recommended:* the "N" cropped from the logo artwork, in white on the site's purple. The whole logo is unreadable at 16px.

**Content**

- **Q8. Are all originals from `njmoses.com.joelmarks.se` saved?** Yes: all four used images are in `src/assets/images/` and identical to the files on that host, checked by hash. *Recommended:* keep the host running until the WordPress site is retired, since the live pages load from it. The hero photo is only 1280px wide; ask the client for a larger original.
- **Q9. Alt text for the two images with empty alt?** *Recommended:* use the proposals in [alt-text-review.md](alt-text-review.md) and let the client correct them.
- **Q17. Hidden page headings on the category and author pages?** They have no `<h1>`. *Recommended:* add one for screen readers only, using the words from the browser title: "Coaching" and "Nicolette Moses".
