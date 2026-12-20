# Plan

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

## To settle in planning

- Forms: service, fields and wording (the live form does not work).
- Metadata site name: "NJMoses Coaching" is assumed (CLAUDE.md D5).
- Favicon source: there is none on the live site, and the logo is text only (D6).
- Adopting D7 would make the mobile header sticky, which the live one is not.
- Which year in the footer line updates (D14): assumed the first only, not the photo credit.
- What to do with `/success/`, the author archive, the search boxes and the embeds.
