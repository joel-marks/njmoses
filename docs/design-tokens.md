# Design tokens

Written 2026-12-20 from `reference/css/`, the captured HTML and computed styles measured at 390, 768, 981 and 1440px (method at the end). Where CSS and computed style disagree, the computed value wins.

Token names follow ss_homepage's `src/styles/tokens.css` wherever the role is the same, so copied components keep working. Live values appear only here and in `tokens.css`. Joel accepted the proposals on 2026-12-20; the decisions are in CLAUDE.md.

## 1. Colour

| Live value | Where | Token | Value |
| --- | --- | --- | --- |
| `#ffffff` | page, cards, header | `--color-bg`, `--color-surface` | same |
| `#7575e4` | two purple bands, buttons | `--color-brand` | same; used only where no small text sits on it |
| `#6666e2` | current nav item | `--color-accent` | same; also bands and buttons (D26) |
| none | button hover | `--color-accent-strong` | `#5f5fdf` |
| `#2b2b2b` | portrait quote and "Call" bands | `--color-surface-dark` | same |
| `#eaeaea` | "Hello, let me introduce my work" | `--color-surface-subtle` | same |
| `#222222` | footer | `--color-footer` | same |
| `#171717` | copyright strip (`rgba(0,0,0,.32)` over the footer) | `--color-footer-strong` | same |
| `#7c7c7c` | body text, post meta, form labels | `--color-fg` | `#666666` (D4) |
| `#666666` | card text, meta links, idle nav (`rgba(0,0,0,.6)`) | `--color-fg` | same |
| `#636363` | headings | `--color-heading` | same |
| `#685b77` | the one violet heading (`rgba(76,59,94,.82)` on `#eaeaea`) | `--color-heading-alt` | same |
| `#007bff` | text links, "Send" button | `--color-link` | `#0071eb` (D4) |
| `#2ea3f2` | hamburger, mobile menu border, TED quote bar | `--color-link` | `#0071eb` |
| `#666666` on `#171717` | copyright line | `--color-on-footer-muted` | `#818181` (D4) |
| `#a8a8a8` | home page step icons | `--color-marker` | same, decorative (D27) |
| `#d8d8d8`, `rgba(0,0,0,.1)` | card borders, sidebar rule | `--color-border-card`, `--color-border` | same |
| `#bbbbbb`, `#ced4da` | form field borders | `--color-border-field` | `#949494` |
| `#6c757d` | placeholder text | `--color-placeholder` | same (4.69:1) |
| `#808080` | rule in posts | `--color-rule` | same |
| none (the live form shows no errors) | contact form error messages, on the dark band (D43) | `--color-error` | `#ff9c9c` |
| none | focus ring on the dark band (D55) | `--color-focus-on-dark` | `#b3b3f5` |
| none | placeholder text on the dark band (D55) | `--color-placeholder-on-dark` | `#b8b8b8` |
| none | the form's buttons while pressed, and while sending (D55) | `--color-accent-pressed`, `--color-accent-busy` | `#4a4ac4`, `#4b4b78` |

## 2. Contrast (D4)

Small text needs 4.5:1. Large text (24px, or 18.66px bold) needs 3:1.

| Pair that fails | Ratio | Proposed | Ratio |
| --- | --- | --- | --- |
| Body, meta and labels `#7c7c7c` on white | 4.17 | `#666666` | 5.74 |
| Body `#7c7c7c` on `#eaeaea` | 3.47 | `#666666` | 4.77 |
| Links `#007bff` on white | 3.98 | `#0071eb` | 4.60 |
| White "Send" on `#007bff` | 3.98 | `#0071eb` | 4.60 |
| White 18px text on `#7575e4` (both bands) | 3.87 | ground `#6666e2` | 4.60 |
| White 15px bold on `#7575e4` (buttons) | 3.87 | ground `#6666e2` | 4.60 |
| Copyright `#666666` on `#171717` | 3.12 | `#818181` | 4.60 |
| "Search" `#666666` on `#dddddd` | 4.23 | goes with the search box (D28) | |

- The minimum change for body text would be `#757575` on white and `#686868` on grey. `#666666` covers both and is already the site's own colour for card text and nav.
- `#6666e2` is already the site's own colour for the current nav item.
- Not text, but below the 3:1 guideline for controls: field borders (1.92) and the hamburger (2.75). Both get the darker values in section 1.
- Passing as they are: idle nav (5.74), current nav item (4.60), headings (6.01), violet heading (5.23), white on the dark bands (14.16) and footer (15.91).

## 3. Type

| Family | Token | Weights |
| --- | --- | --- |
| Cinzel | `--font-heading` | 500 |
| Inter | `--font-body` | 400, 600, 700 |

- No visible text renders in Inter 500: it is set only on the header container, around the logo image. It is not loaded (D25).
- Italics ("or drop me a line…", "I Am Ruth") are synthesised on the live site. Keep that; no italic file.
- The sidebar titles are in the system sans-serif at 300. Use Inter 400 and log it for sign-off.

Live sizes do not change with screen width. At 390px that gives a 58px hero title and a 44px quote that breaks "compassionate" in the middle. The fluid scale (D1) runs from 390px to 1350px:

| Token | Live | Proposed | Line height | Used for |
| --- | --- | --- | --- | --- |
| `--text-display` | 58px | `clamp(34px, 1.5156rem + 2.5vw, 58px)` | 1.2 | hero title |
| `--text-4xl` | 44px, 43px | `clamp(30px, 1.5195rem + 1.4583vw, 44px)` | 1.2 | home headings, both large quotes |
| `--text-3xl` | 35px | `clamp(28px, 1.5723rem + 0.7292vw, 35px)` | 1.2 | page and post titles |
| `--text-2xl` | 30px | `clamp(24px, 1.3477rem + 0.625vw, 30px)` | 1.2 | archive titles, "Call +27…" |
| `--text-xl` | 23px, 24px | `clamp(21px, 1.2363rem + 0.3125vw, 24px)` | 1.2 | profile name, "or drop me a line…" |
| `--text-lg` | 21px | `clamp(20px, 1.2246rem + 0.1042vw, 21px)` | 1.2 | card titles, step titles |
| `--text-base-lg` | 20px | `20px` | 1.1 | footer contact block, "Let's start" |
| `--text-body` | 18px | `18px` | 1.2 | body text |
| `--text-nav`, `--text-button` | 15px | `15px` | 1, 1.7 | nav, buttons |
| `--text-field` | 16px | `16px` | 1.5 | form fields |
| `--text-sm` | 14px | `14px` | 1.55 | post meta, hashtags, sidebar |
| `--text-xs` | 13px | `13px` | 1.65 | copyright line |

Other line heights: steps `--leading-steps` 1.6; testimonials `--leading-loose` 1.87; lists 1.44.

The longest words fit the 312px column at 390px: "Transformative" in Cinzel is 8.70em (244px at 28px), "compassionate," in Inter is 7.47em (224px at 30px).

## 4. Spacing, widths and breakpoints

| Live | Token | Value |
| --- | --- | --- |
| Section padding 54px (from 1350px; 4% of the width below) | `--space-section` | 54px |
| Section padding 50px on phones | `--space-section-sm` | 50px |
| Dark and quote bands `4em` | `--space-band` | 72px |
| Steps section, top | `--space-section-lg` | 122px |
| Row padding 27px, so 54px between rows | `--space-row-y` | 54px |
| Column gap 5.5% | `--space-col-x` | 5.5% |
| Paragraph gap 16px plus 18px | `--space-paragraph` | 34px |
| Heading to text 18px | `--space-title-gap` | 18px |
| Card padding 19px | `--space-card-pad-sm` | 19px |
| Gap between article cards 60px | `--space-card-y` | 60px |
| Side margin 39px on phones, 10% of the window below 1350px | `--space-page-x` | `10vw`: 39px at 390px, as on the live site |
| Content 1080px (80% of narrower windows) | `--width-wide`, `--width-default` | 1080px plus two `--space-page-x` gutters, as `Container` includes them |
| Header side margin 35px; about 5% below 981px | `--space-header-x`, `--space-header-x-sm` | 35px, `5vw` |
| Gap between nav items 22px | `--space-nav-x` | 22px |
| Space between stacked modules 30px | `--space-module` | 30px |
| Button padding | `--space-button-x`, `--space-button-y` | 1.1em, 0.42em |
| Post text, 817px wide | `--measure-reading` | 60ch (D30) |
| Post line height, 1.2 | `--leading-reading` | 1.6 (D30) |
| Sidebar, and the space inside its rule | `--width-sidebar`, `--space-sidebar-pad` | 224px, 22px |
| Short separator in a post | `--width-rule-short` | 100px |
| Embed card, 600px | `--width-link-card` | 600px |
| Step icons, 49px | `--size-marker-w`, `--size-marker-h` | 48 × 3px line (D27) |
| Contact form 60% | `--width-form` | 648px |
| Form label column, 113px of the 648px | `--width-label` | 113px, from 981px |
| Form fields 16 to 19px apart | `--space-field-y` | 16px |
| Label level with its field's text | `--space-label-top` | 11px |
| Badge image 450px | `--width-badges` | 450px, never wider than the column |
| Portrait 76% of its column (183px) | `--width-portrait` | 183px from 981px; `--width-portrait-sm`, 76% of the column, below |

Breakpoints are Divi's: 480, 768, **981** and 1350px. At 981px the nav and columns switch. The four steps are two columns from 768px and four from 981px.

## 5. Radii and shadows

| Live | Token | Where |
| --- | --- | --- |
| 3px | `--radius-sm` | buttons |
| 4px | `--radius` | form fields, "Send" |
| 20% | `--radius-portrait` | portrait |
| none | `--radius-pill` 100px | back to top (D13) |
| `0 1px 0 rgba(0,0,0,.1)` | `--shadow-nav` | header at rest |
| `0 0 7px rgba(0,0,0,.1)` | `--shadow-nav-scrolled` | header after scrolling |
| `10px 10px 10px rgba(0,0,0,.3)` | `--shadow-portrait` | portrait |
| `0 2px 5px rgba(0,0,0,.1)` | `--shadow-panel` | mobile menu |
| `0.12em 0.19em 0.2em #000` | `--text-shadow-hero` | hero title |

On the live site, buttons lose their rounded corners on hover. The rebuild darkens the button instead, as the reference does.

## 6. Header geometry

| | Live | Token |
| --- | --- | --- |
| Height at the top | 80px | `--size-header` |
| Height after scrolling, 981px and up | 54px | `--size-header-compact` |
| Logo, at the top | 331 × 50 on desktop, 283 × 43 at 768px, 195 × 30 at 390px | `--size-logo-h`, `-md`, `-sm`; the width follows |
| Logo, after scrolling | 63% of the height, 34px | `--size-logo-h-compact` |
| Nav text | 15px, 14px after scrolling | `--text-nav`; stays 15px |
| Current item | colour only | plus the 2px underline (D8) |

`--nav-h` falls back to 54px, the height the header has once the page has scrolled to an anchor.

## 7. Hero

- Image `4785d0b3-….jpg`, `cover`, centred, at least 450px tall on desktop and 617px at 390px. Title near the bottom edge. Minimum heights as measured live: `--size-hero-sm` 617px, `--size-hero-md` 547px from 768px, `--size-hero` 476px from 981px.
- Overlay, on every width: `linear-gradient(0deg, rgba(0,0,0,.63) 0%, transparent 44%)`, token `--gradient-hero`. Title white with `--text-shadow-hero`.

Contrast of white against the image and gradient behind the title, without the text shadow:

| Width | Lowest pixel | 1st percentile | Median |
| --- | --- | --- | --- |
| 390 | 2.03 | 4.30 | 12.78 |
| 768 | 2.01 | 4.79 | 13.82 |
| 981 | 3.01 | 5.53 | 13.76 |
| 1440 | 5.73 | 9.56 | 16.26 |
| 1920 | 6.99 | 8.85 | 15.41 |

The title is large text, so it needs 3:1. At 390 and 768px about 0.3% of the pixels fall below that, where sky shows between the trees. The live overlay is enough (D34).

Measured again in the build, with the smaller title lower on the photo (without the text shadow):

| Width | Lowest pixel | 1st percentile | Median |
| --- | --- | --- | --- |
| 390 | 8.45 | 10.33 | 14.83 |
| 768 | 8.85 | 11.42 | 15.64 |
| 981 | 2.86 | 4.67 | 12.74 |
| 1440 | 5.81 | 9.35 | 16.14 |

## 8. What depends on Bootstrap 4.6.2

Found by measuring every page with and without it. Everything else in Bootstrap is ignored.

- **All pages:** heading line height 1.2 and 8px bottom margin; 16px paragraph margin; link blue (Divi's own is `#2ea3f2`).
- **Footer, posts and archives:** the wider container, 1110px instead of 1080px. The footer and post text therefore start 15px left of the page content. The rebuild uses 1080px everywhere.
- **Home:** "I practice…" and "Through this…" are indented 15px by a leftover column class. The rebuild aligns them with their neighbours.
- **Contact:** the whole form: label and field columns, field borders and padding, the envelope box, the blue button.
- **Posts:** margins of the horizontal rule.

## 9. Method

Playwright loaded the captured HTML of all ten pages with scripts removed and with styles, fonts and images from the live server. Ratios use the WCAG formula, with semi-transparent colours flattened first. The hero figures come from the rendered pixels behind the title. The scripts ran from a temporary folder and are not committed. The header's scrolled state comes from the capture notes and CSS, since it needs Divi's script.

## 10. Redesign round 1

Added or changed on 2026-12-21 (CLAUDE.md D41 to D49). `tokens.css` has every value.

| Token | Value | Used for | Contrast |
| --- | --- | --- | --- |
| `--color-surface-tint` | `#ededfc` | chips, icon discs, author box | heading-alt 5.41, fg 4.95 |
| `--color-accent-text` | `#4a4ac4` | link on the tint | 5.91 |
| `--color-ring` | `#d1d1f6` | ring of the round portrait | decorative |
| `--color-surface-dark-raised` | `#383838` | contact fields | white 11.73 |
| `--color-error` | `#ff9c9c` (was `#b00020`) | form errors on the dark band | 7.07 |
| `--radius-card`, `--shadow-card`, `--space-card` | 12px, soft shadow, 20 to 28px | cards, tiles, photos in posts | |
| `--size-icon`, `--size-icon-lg` | 28px, 52px | icons in tiles, above the steps | |
| `--size-portrait-lg`, `--size-portrait-sm` | 320px, 120px | Profile, author box | |

Gone with what they styled: `--color-marker`, `--size-marker-w`, `--size-marker-h`, `--color-placeholder`, `--width-label`, `--space-label-top`, `--width-sidebar`, `--space-sidebar-pad` and `--leading-loose`.
