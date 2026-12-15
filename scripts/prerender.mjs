/*
 * Build-time prerender: writes static HTML for every page so search
 * engines and link previews get full content, titles and metadata
 * without running JavaScript. Also writes sitemap.xml and 404.html.
 * Runs after `vite build` and the SSR build (see package.json).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssr = path.join(root, 'dist-ssr', 'entry-server.js');

const { render, PAGES, NOT_FOUND, headTags, SITE } = await import(pathToFileURL(ssr).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

function page(meta, url) {
  const html = render(url);
  return template
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, headTags(meta))
    .replace('<!--app-->', html);
}

for (const meta of PAGES) {
  const out = meta.path === '/' ? 'index.html' : `${meta.path.slice(1)}.html`;
  fs.writeFileSync(path.join(dist, out), page(meta, meta.path));
  console.log(`prerendered ${meta.path} -> ${out}`);
}
fs.writeFileSync(path.join(dist, '404.html'), page(NOT_FOUND, '/404'));
console.log('prerendered 404.html');

const today = new Date().toISOString().slice(0, 10);
const urls = PAGES.map(
  (p) => `  <url>
    <loc>${SITE.url}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority.toFixed(1)}</priority>
  </url>`,
).join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log(`sitemap.xml with ${PAGES.length} pages`);

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
