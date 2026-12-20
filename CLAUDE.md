# njmoses: project rules

## Context
- Rebuild of https://njmoses.com/ (WordPress, Divi; Nicolette Moses's coaching site) as an Astro static site.
- https://github.com/joel-marks/ss_homepage (public, complete) is the **reference implementation** for stack, rules, tooling and decisions. https://github.com/joel-marks/ss_refindyourway is the earlier one. Reuse the reference's components, chrome, token structure and tooling wherever this site's design fits, rather than reinventing them. Which pieces are reused is decided in planning, not before.
- All content is the client's copyright. Reproduce it exactly.

## Locked stack (do not deviate without asking Joel)
- Astro, latest stable, static output only.
- Tailwind CSS, latest stable, CSS-first config. Default colour palette removed; only semantic tokens (bg, surface, fg, muted, accent, border, etc.) and font tokens defined as CSS variables. No raw hex values in components.
- Google Fonts fetched at build time and served locally (Astro's built-in fonts feature if stable, else Fontsource). No runtime calls to Google.
- Icons: minimal or none. Ask before adding any icon library. Never hand-draw SVG icons.
- Blog posts in an Astro content collection (Markdown). Pages as .astro files built from reusable section components.
- Markdown: GFM stays on. Problems in the content are fixed with narrowly scoped plugins (as `src/lib/markdown-fixes.mjs` does in the reference), never by turning GFM off.
- No JS framework. Any interactivity is a small vanilla custom element.
- npm. No new runtime dependencies without asking. Dev-only tooling for capture and verification (Playwright, an HTML parser) is allowed.
- Hosting: GitHub Pages via GitHub Actions (the official Astro deploy workflow, `withastro/action`, as in the reference's `.github/workflows/deploy.yml`), custom domain njmoses.com (this site's own domain, `public/CNAME`), no base path. Do not change repo Pages settings or DNS; Joel does that.
- Forms: decided in planning. No secret belongs in this repo.

## Rules
1. Text must be identical to the live site: wording, punctuation, capitalisation, curly quotes, dashes, line breaks. Extract it verbatim from the rendered HTML. Never correct or paraphrase. The only permitted change is updating the footer copyright year to the current year.
2. Typos, grammar issues, broken links and odd behaviour are logged in ISSUES.md, not fixed.
3. Keep every existing URL slug and in-page anchor.
4. Match the look and feel as closely as possible with Tailwind. Mobile first and fully responsive.
5. Images use the original full-size files from wp-content/uploads, stored in src/assets/images/ with their original filenames.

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

None yet. Numbering starts at D15.

## Git workflow
- All changes are made on a descriptively named branch, never directly on main.
- When the work is done: push the branch, open a pull request with `gh` (a clear title, and a body summarising the changes and how to check them on local), and give Joel the PR link.
- Claude Code manages git end to end: branch, commit, push, PR, squash merge with --delete-branch, pull main, and watch the deploy. Joel's approval to merge is standing, provided the build and verify-text pass. Stop and report on a merge conflict or a failing check. Never force-push main. Never rewrite history that has been pushed.

## Key files
- docs/inventory.md: every page URL and how it was found
- docs/media-manifest.md: every image and where it is used
- MISSING-MEDIA.md: images that could not be retrieved
- docs/plan.md: capture notes and open questions; token values (docs/design-tokens.md), component plan and URL map come in planning
- docs/alt-text-review.md and docs/client-signoff.md: written during the build, for the client
- reference/: captured HTML, CSS, screenshots and text of the live site
- ISSUES.md: problems found in the source content
