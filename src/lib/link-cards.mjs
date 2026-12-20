/**
 * Satteri hast plugin: the LinkCard (CLAUDE.md D31).
 *
 * The live "Useful links" post embeds two articles. Each is a plain Markdown
 * link on a line of its own in the post; this turns that paragraph into an
 * outlined card. Only the two addresses below, so no other link is touched.
 * Styled in components/content/Prose.astro.
 *
 * The value is the site name under the title, as the live embed shows it. TED's
 * embed never appears on the live page, so its card has none.
 */
/** @import { HastPluginDefinition } from 'satteri' */

const CARDS = new Map([
  ['https://sarafinamagazine.com/2018/09/26/a-conversation-with-nicolette-moses/', 'Sarafina Magazine'],
  ['https://ideas.ted.com/the-7-types-of-rest-that-every-person-needs/', ''],
]);

const span = (className, value) => ({
  type: 'element',
  tagName: 'span',
  properties: { className: [className] },
  children: [{ type: 'text', value }],
});

/** @returns {HastPluginDefinition} */
export function linkCards() {
  return {
    name: 'link-cards',
    element: {
      filter: ['p'],
      visit(node, ctx) {
        const [link, ...rest] = node.children;
        if (rest.length || link?.type !== 'element' || link.tagName !== 'a') return undefined;

        const href = String(link.properties?.href);
        const source = CARDS.get(href);
        if (source === undefined) return undefined;

        const children = [span('link-card-title', ctx.textContent(link))];
        if (source) children.push(span('link-card-source', source));

        return {
          type: 'element',
          tagName: 'p',
          properties: {},
          children: [{ type: 'element', tagName: 'a', properties: { href, className: ['link-card'] }, children }],
        };
      },
    },
  };
}
