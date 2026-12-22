# Issues found on the live site

Logged during capture, 2026-12-20. Nothing has been fixed.

## Serious

1. **The contact form cannot deliver messages.** It posts to `https://forms.un-static.com/forms/YOUR_ENDPOINT_REFERENCE`, a placeholder. The name and email inputs also have no `name` attribute, so their values would not be sent even with a real endpoint. The page says the message "will go directly to my email". Not tested by submitting.
2. **The live site loads images from another host**, `njmoses.com.joelmarks.se`: the logo (every page), the portrait, the badges and the hero background.
3. **Pages scroll sideways on phones.** At 390px every page is 405px wide (the header logo container), and the home page is 489px wide (the badge image).

## Broken or odd links

- `/contact/`: "Un-static Forms" has `href="Un-static Forms"`, which is a 404.
- Unlocking Wellness post: "nxtwell.com" (`http://nxtwell.com`) returns 404. Removed on 2026-12-21 (D46).
- `/useful-links/`: the health24 link redirects to news24.com and returns 404.
- Both posts: "0 comments" links to `#respond`, which does not exist.
- `/success/` is linked from nowhere. It is the form's thank-you page, which the broken form cannot reach.
- Footer phone numbers and email address are plain text, not links. The phone number is new and a link since 2026-12-22 (D56).
- No `href="#"` links were found.

## Wording and typos (keep verbatim)

Suggested corrections: docs/proofread.md (none applied).

- `/profile/`: "INTERGRAL COACH®" (Integral).
- `/`: "teacher and confidante, Now it’s time" (comma before a capital); the quote has no full stop.
- `/`: "How Can I help you?" (capital C).
- `/`: "I practice Integral Coaching" (British and South African spelling of the verb is "practise").
- `/` has "non-judgemental"; the Unlocking Wellness post has "non-judgmental".
- `/`: "Let's start" uses a straight apostrophe; the rest of the site uses curly ones.
- `/testimonials/`: "no -nonsense" (stray space). Only one testimonial is in quotation marks.
- Unlocking Wellness post: "Image credit, Unspash." (Unsplash), and no image appears with it (credit corrected on 2026-12-21 for the new photo, D52); "issues —from" (spacing).

## Inconsistent names

- `<title>` and logo alt text: "NJMoses Coaching".
- Logo artwork: "N J Moses Consulting".
- Footer: "Nicolette J Moses Consulting (Pty) Ltd".
- Profile heading: "NICOLETTE J. MOSES"; posts: "Nicolette Moses".
- Home `<title>` suffix: "Coaching and Integral Leadership".

## Structure, metadata and behaviour

- The home page has six `<h1>`s. The category and author archives have none.
- The live `/profile/` has no photo in its left column, under the name heading. The rebuild adds the home page portrait there, at Joel's request (docs/client-signoff.md, item 18). Not a build defect.
- The portrait and the badge image have empty `alt`. The badges carry information.
- No favicon (the rebuild adds one, the "N" of the logo on purple, for the client to review), meta description or Open Graph tags.
- The badge artwork includes a certification marked "through 2020".
- Footer: "©2024" is out of date. The same line also has "Cover image ©2024 Nina Swart", a photo credit.
- `/useful-links/`: the TED embed stays hidden, so only its fallback link shows.
- The recent-posts sidebar renders in a light system font, unlike the rest of the site, and capitalises every word of the titles.
- Post sidebars have a WordPress search box, which a static site cannot serve as it is.
- `robots.txt` sets `crawl-delay: 60`.

## Changed in the rebuild for legibility (D4, D26)

For the client to accept or revert; see docs/client-signoff.md, item 6.

- Body text, links and the copyright line are darker, to reach 4.5:1.
- The purple behind white text is `#6666e2` instead of `#7575e4` (4.60:1 instead of 3.87:1).
