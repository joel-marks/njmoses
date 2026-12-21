/** The web manifest (CLAUDE.md D6, D32), built so its colours come from tokens.css. */
import tokens from '../styles/tokens.css?raw';
import { readToken } from '../lib/tokens.mjs';
import { SITE_NAME } from '../data/site';

export const GET = () =>
  new Response(
    JSON.stringify(
      {
        name: SITE_NAME,
        short_name: SITE_NAME,
        icons: [192, 512].map((size) => ({
          src: `/favicon-${size}.png`,
          sizes: `${size}x${size}`,
          type: 'image/png',
        })),
        theme_color: readToken(tokens, '--color-accent'),
        background_color: readToken(tokens, '--color-bg'),
        display: 'browser',
      },
      null,
      2,
    ),
  );
