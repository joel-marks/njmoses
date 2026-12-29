# njmoses: project rules

## Context
- Rebuild of https://njmoses.com/ (WordPress, Divi; Nicolette Moses's coaching site) as an Astro static site.
- https://github.com/joel-marks/ss_homepage (public, complete) is the **reference implementation** for stack, rules, tooling and decisions. https://github.com/joel-marks/ss_refindyourway is the earlier one. Reuse the reference's components, chrome, token structure and tooling wherever this site's design fits, rather than reinventing them. Which pieces are reused is decided in planning, not before.
- All content is the client's copyright. Reproduce it exactly.

## Locked stack (do not deviate without asking Joel)
- Astro, latest stable, static output only.
- Tailwind CSS, latest stable, CSS-first config. Default colour palette removed; only semantic tokens (bg, surface, fg, muted, accent, border, etc.) and font tokens defined as CSS variables. No raw hex values in components.
- Google Fonts fetched at build time and served locally (Astro's built-in fonts feature if stable, else Fontsource). No runtime calls to Google.
- Icons: only Phosphor SVG files copied into `src/assets/icons/` (D41). Ask before adding any other icon library. Never hand-draw SVG icons.
- Blog posts in an Astro content collection (Markdown). Pages as .astro files built from reusable section components.
- Markdown: GFM stays on. Problems in the content are fixed with narrowly scoped plugins (as `src/lib/markdown-fixes.mjs` does in the reference), never by turning GFM off.
- No JS framework. Any interactivity is a small vanilla custom element.
- npm. No new runtime dependencies without asking. Dev-only tooling for capture and verification (Playwright, an HTML parser) is allowed.
- Hosting: GitHub Pages via GitHub Actions (the official Astro deploy workflow, `withastro/action`, as in the reference's `.github/workflows/deploy.yml`), custom domain njmoses.com (this site's own domain, `public/CNAME`), no base path. Do not change repo Pages settings or DNS; Joel does that.
- Forms: OpenSendForm (D18). No secret belongs in this repo.

## Rules
1. Text must be identical to the live site: wording, punctuation, capitalisation, curly quotes, dashes, line breaks. Extract it verbatim from the rendered HTML. Never correct or paraphrase. The only permitted change is updating the footer copyright year to the current year.
2. Typos, grammar issues, broken links and odd behaviour are logged in ISSUES.md, not fixed.
3. Keep every existing URL slug and in-page anchor.
4. Match the look and feel as closely as possible with Tailwind. Mobile first and fully responsive.
5. Images use the original full-size files from wp-content/uploads, stored in src/assets/images/ with their original filenames.
6. read https://opensendform.com/osf-integration.md before touching the form

## Decisions

The numbering is this site's own; the matching reference decision is in square brackets. Where a decision is a scoped exception to a rule above, it says so.

### Adopted from ss_homepage

- **D1. Type scale** [D1]. One consistent fluid scale using `clamp()`, derived from the live desktop sizes. Nothing overflows at 390px. No heading smaller than body text. Replaces Divi's inconsistent mobile overrides.
- **D2. Clean Markdown** [D2] *(scoped exception to rule 1)*. Content is clean Markdown, not raw HTML. Every word, punctuation mark and quote stays identical. Blank paragraphs and Gutenberg/Divi migration debris are dropped.
- **D3. Alt text** [D3] *(scoped exception to rule 1)*. Write alt text for every meaningful image; decorative images get empty alt. All proposed alt text goes in `docs/alt-text-review.md` (file, page, proposed alt) for client sign-off.
- **D4. Small-text contrast** [D4]. Small text must pass WCAG AA (4.5:1). Where a brand colour fails, keep the original for surfaces, borders and large headings, and use a darker same-hue token for small text. Called out in the build report and ISSUES.md because the client may want it reverted.
- **D5. Site name in metadata** [D5]. Visible text stays verbatim, including inconsistent names. Metadata (title suffix, `og:site_name`, schema) uses "NJMoses Coaching", the name in the live `<title>` and logo alt text.
- **D6. Favicon** [D6]. The live site has none. Derive one from the logo, with apple-touch-icon and manifest sizes, and log it in ISSUES.md for client review. The logo is lettering only, so what to derive it from is settled in planning.
- **D7. Sticky nav** [D7]. Primary nav sticky, with no layout shift, kept in the tab order, and instant under `prefers-reduced-motion`. The reference's hiding contact bar has no counterpart here: the live site has no top bar.
- **D8. Active nav item** [D8]. Current page's nav item underlined from tokens (`--size-nav-underline` at 2px, `--space-nav-underline-offset`, the active nav colour) with `aria-current="page"`.
- **D9. Nav shadow** [D9]. `--shadow-nav` at rest, `--shadow-nav-scrolled` once scrolled.
- **D10. Anchor offsets** [D10]. Every anchor target gets `scroll-margin-top: var(--anchor-offset)` = `calc(var(--nav-h) + 10vh)`, with `--nav-h` measured at runtime. The live site has no working in-page anchor.
- **D11. Section spacing** [D11]. The opening section of a page uses the standard section padding; no hero-only spacing token.
- **D12. Card padding** [D12]. Outlined cards have real padding inside the border rather than text touching it.
- **D13. Back to top** [D13]. Pill button, fixed bottom-right, appears after about one viewport of scroll. Vanilla custom element; the arrow is CSS-drawn (the reference's `ArrowCircle`, its D35), `aria-hidden`, with the name on `aria-label`; smooth scroll, instant under reduced motion; focus moves to the logo link; hidden from the tab order while away; the footer reserves its height on small screens.
- **D14. Copyright year** [D14, rule 1]. Derived at build time, so it is always the current year. It applies to the site's own copyright year, not the photo credit on the same line.

### Specific to this site

Settled in planning, 2026-12-20. D25 onwards are Joel's answers to the plan's questions, given the same day.

- **D15. One `<h1>` per page.** *Levels changed by D48.* On the home page "How Can I help you?" stays the `<h1>` and the other five become `<h2>`, styled as they look now. Structural only; no text changes.
- **D16. All ten pages are rebuilt at their live URLs**, including `/success/`, `/category/coaching/` and `/author/njmoses/`. The two archives share one layout.
- **D17. Shrinking header.** The header goes from 80px to 54px once scrolled, as on the live site. The sticky shell keeps a fixed height in the page, so nothing shifts (D7). `--nav-h` is the shrunk height.
- **D18. Contact form.** *Fields, redirect and script replaced by D53.* OpenSendForm, with the reference's `ContactForm` and `osf.css`. Fields `name`, `email` and `message`, with the live labels and placeholders; button "Send"; then a redirect to `/success/`. `osf.js` has no redirect setting, so a small custom element listens for its `osf:success` event. `osf.js` handles Turnstile and fetches the site key itself. The envelope icon is dropped. The form ID is `OPENSENDFORM_FORM_ID` in `src/data/site.ts`, from Joel's snippet in `docs/form-snippet.html`, and is set nowhere else in the code.
- **D19. Icon-font glyphs are not text.** The letters `v`, `w`, `l` and similar in the live HTML draw icons. They are not reproduced as text, and neither is the hidden "Select Page" label.
- **D20. No scroll-spy.** *Replaced by D43.* No nav item links to an on-page anchor.
- **D21. One content width**, 1080px, for pages, posts and footer. Leftovers of Bootstrap (a 1110px container and two 15px indents) are not reproduced.
- **D22. Excerpts are stored, not generated.** *Changed by D45: one `description` per post.* "Useful links" has one excerpt on `/articles/` and another in the archives, both verbatim.
- **D23. Page language** is `en-GB`, as on the reference. The live site says `en-US`.
- **D24. Verification.** `npm run build`, then `npm run verify-text` and `npm run verify-site` (D48), after every build. It checks every page that has a source file in `src/pages` (or a post in the collection) and lists the others as skipped; every built page must pass. The script's EXPECTED list names every deliberate text difference, with its decision, and nothing else.
- **D25. Font weights.** Cinzel 500; Inter 400, 600 and 700. Inter 500 is not loaded: no visible text uses it.
- **D26. Darker purple** *(scoped exception to rule 4, under D4)*. Bands and buttons that carry small white text use `--color-accent`, the purple the live site has for the current menu item, instead of `--color-brand`.
- **D27. Step icons.** *Replaced by D42.* The four icon-font glyphs above the home page steps become a short grey CSS line, decorative. No icon library.
- **D28. Search and comments removed** *(scoped exception to rule 1)*. The search box, "0 comments" and the separator before it are not rebuilt.
- **D29. "(Powered by Un-static Forms)" removed** *(scoped exception to rule 1)*. The new form does not use that service, and the link is broken.
- **D30. Reading measure** *(the sidebar is gone: D45)* *(scoped exception to rule 4)*. Post body text is limited to `--measure-reading` (60ch) with line height 1.6. Titles and sidebar stay where they are.
- **D31. Embeds.** Sarafina Magazine and TED become static link cards. The YouTube video stays an iframe, from `www.youtube-nocookie.com`, with `loading="lazy"` and a `title`, because that is closer to the live page.
- **D32. Favicon.** The "N" from the logo artwork, in white on `--color-accent`, made by `npm run make-favicon`. The manifest is built by `src/pages/site.webmanifest.ts`, so its colours come from `tokens.css`.
- **D33. Sticky header on phones** *(scoped exception to rule 4)*. D7 and D17 apply at every width, although the live header scrolls away below 981px.
- **D34. Hero overlay unchanged.** The live gradient and text shadow stay as they are.
- **D35. Headings in posts.** *Look changed by D45.* Every heading keeps Cinzel. The two bold lines that act as headings in the Unlocking Wellness post become real headings and keep their look.
- **D36. Hidden archive headings.** *Replaced by D45: they are visible.* The category and author pages get an `<h1>` for screen readers only: "Coaching" and "Nicolette Moses".

### Contact form build

- **D37. Redirect after sending.** *Superseded by D53.* ss_homepage has no redirect, so `<contact-form>` (in `ContactForm.astro`) listens for `osf:success`, resets the form and opens `/success/`. `osf.js` keeps its interface on, for the error messages; its success dialog and panel are hidden in `osf.css` while the element is defined. Without JavaScript the form posts to OpenSendForm, which shows its own confirmation page.
- **D38. All three fields are required** *(superseded by D53)* *(scoped exception to rule 4)*. The live form requires none.

### Footer

- **D39. Web services credit** *(scoped exception to rule 1)*. Joel, 2026-12-20: footer credit, linked to Joel's LinkedIn. The copyright line ends " | web services Joel Marks", with "Joel Marks" linking to https://www.linkedin.com/in/joelbmarks/ in a new tab. The link is `--color-on-footer`, underlined on hover.
- **D40. "Carbon neutral hosting" removed** *(scoped exception to rule 1)*. Joel, 2026-12-20: the phrase and its separator come out of the copyright line.

### Redesign round 1

Joel, 2026-12-21. The site is live, and these decisions change it on purpose. For the items below they override rules 1, 2 and 4. All other text stays verbatim, and typos are still only proposed (D50).

- **D41. Icon library.** Phosphor (MIT), light weight. Files are copied from `@phosphor-icons/core`, which is then uninstalled, and inlined by `src/components/content/Icon.astro`: no icon font, no client JavaScript. `src/assets/icons/README.md` lists every icon, with the licence.
- **D42. Step icons** (replaces D27). Interview, Sessions, Plan and Re-check each get an icon above the title, in `--color-accent` at `--size-icon-lg`, with no box or background. Four columns from 768px, two from 480px, one below.

- **D43. Contact form on the home page** (replaces D20). The form is in the last section of `/`, the live "Call +27 83 256 1104" band (`ContactSection`, `id="contact"`): Joel, 2026-12-21, no section of its own. The copy is new, at Joel's request: "Get in touch", the form as the preferred way, then "Prefer to talk?" with the phone number as a link. It replaces the texts of that band and of the Contact page. The form follows the site's own styling: straight on the dark band, white labels above dark fields, purple focus, and the purple button instead of the live blue one. `osf.js` loads only there. The nav item "Contact" goes to `/#contact`. `NavScrollSpy`, from ss_refindyourway and made generic, highlights it on the home page. Scrolling is smooth, instant under reduced motion. The mobile menu closes when a link in it is followed. `/contact/` is a static redirect to `/#contact` (Astro `redirects`). `verify-text` compares its live text as part of the home page (`MOVED`) and checks the redirect.

- **D44. Profile page.** The portrait (`Portrait.astro`) is a CSS circle of at most 320px with a 3px `--color-ring` and no shadow. The name line, verbatim, opens the right column. The five capitals labels become real `<h3>`s in bold. "Areas of expertise" are pills on `--color-surface-tint` (`Chips`). "Clients" are outlined tiles, each with a matched icon in a tinted circle (`IconTiles`): two columns from 768px, one below. The home page portrait keeps its shape.

- **D45. Articles and posts** (changes D16, D22, D30, D35, D36).
  - *Collection:* Markdown with typed frontmatter: `title`, `description` (at most 160 characters; the card excerpt and the meta description), `pubDate`, `updatedDate`, `heroImage`, `heroAlt`, `tags`, plus `video` for "Useful links". Newest first, then by title.
  - *Lists:* `/articles/`, `/category/<tag>/` (one page per tag) and `/author/njmoses/` share `ArchiveLayout`, a grid of `PostCard`s. The title's link covers the card. All three have a visible `<h1>`.
  - *Posts:* photo, title, author, date, reading time (200 words a minute) and tag, body at 60ch, author box, previous and next post, then a "Get in touch" band to `/#contact`. No sidebar.
  - *Post photos.* Neither live post had an image. Unlocking Wellness has the theatre seats Joel supplied (D52); "Useful links" uses the home page photo as a placeholder.
  - Dates keep the live format ("Nov 19, 2024").

- **D46. nxtwell removed.** Its one mention, in the credit line of the Unlocking Wellness post, is gone with its link and separator. No post was about it, so nothing was deleted or redirected. `reference/` and `docs/inventory.raw.json` keep it: they record the old site.

- **D47. Testimonials** *(scoped exception to rule 1: punctuation)*. `/testimonials/` is a grid of outlined cards, two per row from 768px, equal in height, with a soft shadow (`--shadow-card-rest`), a large CSS quote mark (`aria-hidden`) and a small lift on hover, off under reduced motion. Name and role are separate lines, so the live "— " and the first ", " go; the home page quote gets the same treatment. The reading order on phones is Ben, Gillian, Carla, Amanda, so that each card keeps its place on a computer.

- **D48. Headings, search and sharing** (changes D15). Joel: a section without a visible title still has a heading.
  - *Headings:* one `<h1>` per page. `Section` takes `hiddenTitle` for an `<h2>` that only screen readers get, or `labelledby` for a visible one, and wires `aria-labelledby`. On the home page the four offers and the four steps are `<h3>`s under hidden `<h2>`s. No level is skipped.
  - *Head:* every page has its own `description` (at most 160 characters, listed in docs/client-signoff.md), a canonical address, and Open Graph and Twitter tags. The share picture is the home page photo at 1200 x 630 as JPEG (`src/lib/share-image.ts`); a post uses its own photo. The live `<title>`s stay.
  - *Structured data* (`src/lib/schema.ts`): `ProfessionalService` and `Person` on `/` and `/profile/`, `BlogPosting` on posts. Only facts that are on the site, so no address.
  - *`sitemap.xml` and `robots.txt`* are built by `src/pages/*.ts`.
  - *`npm run verify-site`* checks all of this, plus links, redirects, images, raw hex colours, sideways scroll at 320px and layout shift.

- **D49. Images.** Every image goes through `src/components/content/Photo.astro`: AVIF and WebP in several widths with `sizes`, a JPEG or PNG fallback, and width and height. Widths never exceed the original. The hero of `/` and of each post loads first with `fetchpriority="high"`. The logo is eager without the priority, because it is in view on every page. Everything else is lazy. Source and served sizes are in docs/media-manifest.md.

- **D50. Proofreading.** docs/proofread.md lists suggestions in British English. None is applied until Joel or Nicolette ticks it.

- **D51. New portrait** *(scoped exception to rule 5)*. Joel, 2026-12-21: `nicolette-moses-portrait.jpeg` replaces the old photo everywhere: `/profile/`, the author box, the home page quote and the `Person` data. New alt text, for sign-off. The old file is deleted.

- **D52. Unlocking Wellness photo** *(scoped exception to rule 5)*. Joel, 2026-12-21: `theatre-seats-pexels-35657609.jpg`, from Pexels, heads the post, its card and its link preview. Kept whole; the crops are made by CSS and `astro:assets`. The credit line reads "Image credit: Yunuen Zempoaltecatl, Pexels." instead of "Image credit, Unspash.", approved by Joel the same day.

- **D53. Use OSF's snippet verbatim** *(snippet and loading replaced by D57)* (supersedes D37 and D38, and D18's fields and custom element). Joel, 2026-12-21: the form failed on the live site. It is now OpenSendForm's official snippet, `docs/form-snippet.html`, in `ContactForm.astro`: email and message, both required, the honeypot, "Send", then `osf.js`. The only changes are class attributes and the label "Email" for the snippet's "Your email", as on the live site. No Name field, placeholders, custom element or other script touches the form, and there is one form and one `osf.js` tag on the page. OpenSendForm shows its own confirmation; `/success/` is still built but the form does not open it. `osf.css` keeps the token styling.

### Badge, form theming, UK phone

Joel, 2026-12-22.

- **D54. MCS badge** *(scoped exception to rules 1 and 5)*. `icf-mcs-mentor-coach-specialization-acc-level.png`, supplied by Joel, is the fourth badge on the home page, after the strip of three (`ICF.png`) and at the same height as the badges in it (`--width-badge`). One row from 768px; on phones it starts a second row. The JPEG's corners were flattened onto white: the PNG has a rounded-rectangle alpha mask, 2px inside the edge.
- **D55. Every form state is themed for the dark band** *(updated by D57 and D58)* (extends D53, whose snippet is unchanged). `osf.css` styles all that `osf.js` 0.2.1 adds, and its header lists it; nothing but CSS is involved.
  - *Success:* the confirmation takes the form's place, in the page. The white panel was the default of `--osf-overlay-bg`.
  - *Errors:* the server's message shows just above the button. `:user-invalid` fields get a thicker red outline and a message on the label's line, as generated content, so nothing moves.
  - *Sending:* the spinner is beside the button, which keeps its size.
  - *Turnstile* is always dark: `data-osf-theme="dark"` (D58).
  - *`npm run verify-form`* checks 20 states at 390 and 1440px, with contrast, against stubbed answers, and saves docs/screens/form-states/. Run it after any change to the form or a new `osf.js` version.
- **D56. One phone number** *(scoped exception to rule 1; changes D43)*. The client's only current number is +44 7304 019530. It is `footerContact.phone` in `src/data/site.ts`, set nowhere else in the code: the footer shows it as a `tel:` link, and the JSON-LD has it as `+447304019530`. Both old numbers are gone from the site; they remain only in records of the old site (`reference/`, `EXPECTED.removed`, docs). The contact section is about the form only: "Prefer to talk? Call me on …" is removed.

- **D57. New OSF embed code** *(format, loading and CSS changed by D58)* (updates D53 and D55). Joel, 2026-12-27: `docs/form-snippet.html` is the embed code from the OSF admin panel, with an inline starter script that loads `osf.js`. `ContactForm.astro` holds a byte-for-byte copy of the script: replace it by command, never edit or format it. There is no `action`, no `osf.js` tag and no script of our own. Without JavaScript the form shows "This form needs JavaScript." and cannot send. In `osf.css` the spinner is inside the button's padding. `npm run verify-form -- --no-pictures` runs the checks without saving pictures.
- **D58. Embed code, format 3** *(scoped exception to rule 1: new visible text)* (changes D55 and D57). Joel, 2026-12-29: the form uses openSendForm's embed code with `data-osf-embed="3"` and `data-osf-turnstile`. `data-osf-load="focus"`: nothing is requested from OSF or Cloudflare until someone uses the form; this no longer waits for a privacy page. `data-osf-theme="dark"` is fixed, because the band is always dark. The code's notice about personal details stands under the fields, without a privacy link. OSF places the Turnstile box and, at the right edge, the button. The confirmation and the "no connection" message lie on top of the form in the band's colours. `npm run verify-form` tests format 3; the pictures in docs/screens/form-states/ show format 1 until it is next run without `--no-pictures`.
- **D59. One placeholder** *(scoped exception to rule 1: new visible text)* (changes D53, which had none). Joel, 2026-12-29: the message field shows "Please use this form to request contact, don’t disclose personal details." It goes away on focus and comes back if the field is left empty, with CSS only, in `--color-placeholder-on-dark`. The email field has none.
- **D60. Privacy page** *(scoped exception to rule 1: new visible text)* (changes D39). Joel, 2026-12-29: `/privacy/` (`src/pages/privacy.astro`), a short policy in Nicolette's name, not the company's; Nicolette is responsible for it, not Joel. The copyright line ends " | Privacy", in the credit's style. It is never in the menu. Joel left the YouTube video on "Useful links" out of the text on purpose. Update the policy whenever the site gains analytics or browser storage, or the form asks for sensitive details or uses details for something else.

## Git workflow
- All changes are made on a descriptively named branch, never directly on main.
- When the work is done: push the branch, open a pull request with `gh` (a clear title, and a body summarising the changes and how to check them on local), and give Joel the PR link.
- Claude Code manages git end to end: branch, commit, push, PR, squash merge with --delete-branch, pull main, and watch the deploy. Joel's approval to merge is standing, provided the build and verify-text pass. Stop and report on a merge conflict or a failing check. Never force-push main. Never rewrite history that has been pushed.

## Key files
- docs/inventory.md: every page URL and how it was found
- docs/media-manifest.md: every image and where it is used
- MISSING-MEDIA.md: images that could not be retrieved
- docs/plan.md: capture notes, component plan, URL map, build order and Joel's answers
- docs/design-tokens.md: token values and the live values they come from
- docs/alt-text-review.md and docs/client-signoff.md: for the client; drafted in planning, completed during the build
- reference/: captured HTML, CSS, screenshots and text of the live site
- ISSUES.md: problems found in the source content
