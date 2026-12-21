/**
 * Reads one token out of the text of src/styles/tokens.css, for the few places
 * a custom property cannot reach: the theme-color tag, the web manifest and
 * the favicon artwork. It keeps tokens.css the only file with colour values.
 *
 * @param {string} css  contents of tokens.css
 * @param {string} name e.g. '--color-accent'
 * @returns {string}
 */
export function readToken(css, name) {
  const match = css.match(new RegExp(`${name}:\\s*([^;]+);`));
  if (!match) throw new Error(`${name} not found in tokens.css`);
  return match[1].trim();
}
