# Page inventory

Discovered 2026-12-20 with `npm run discover`: a recursive crawl of rendered links, plus the sitemaps. Raw data: [inventory.raw.json](inventory.raw.json).

**Host:** `https://njmoses.com` is canonical. `https://www.njmoses.com` and both `http://` forms 301 redirect to it.

**Sitemaps:** WordPress core (`/wp-sitemap.xml`; `/sitemap.xml` redirects to it; `/sitemap_index.xml` is 404). No Yoast. The index lists posts, pages, categories and users.

**Found by:** "Crawl" names the page regions that link to the URL.

| URL | Slug | Crawl | Sitemap | Flag |
| --- | --- | --- | --- | --- |
| https://njmoses.com/ | `home` | header | pages | |
| https://njmoses.com/profile/ | `profile` | header | pages | |
| https://njmoses.com/articles/ | `articles` | header | pages | |
| https://njmoses.com/testimonials/ | `testimonials` | header | pages | |
| https://njmoses.com/contact/ | `contact` | header, body | pages | |
| https://njmoses.com/success/ | `success` | none | pages | **Sitemap only** (form thank-you page) |
| https://njmoses.com/unlocking-wellness-in-the-entertainment-industry-the-transformative-power-of-coaching/ | `unlocking-wellness-…-coaching` | body | posts | |
| https://njmoses.com/useful-links/ | `useful-links` | body | posts | |
| https://njmoses.com/category/coaching/ | `category-coaching` | body | categories | |
| https://njmoses.com/author/njmoses/ | `author-njmoses` | body | users | |
| https://njmoses.com/contact/Un-static%20Forms | (none) | body of `/contact/` | none | **Crawl only.** 404, a broken link, not a page |

10 real pages. No tag archives and no pagination are linked. The broken URL is left out of `scripts/pages.json`, so it is not captured or verified.
