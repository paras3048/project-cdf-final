import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import Layout from './Layout';

/* Build-time render of one route to HTML (see scripts/prerender.mjs). */
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <Layout />
      </StaticRouter>
    </StrictMode>,
  );
}

export { PAGES, NOT_FOUND, headTags, SITE } from './seo';
