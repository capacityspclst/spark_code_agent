import fs from 'fs';
import path from 'path';
import { buildPageHtml } from '../dist-server/entry-server.js';

const DIST = path.resolve('dist');
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');

function writePage(route, url) {
  const html = buildPageHtml(template, url);
  const outDir = path.join(DIST, route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
}

writePage('', '/');
for (const p of ['/services', '/training', '/about', '/contact', '/systems', '/engagements', '/products']) {
  writePage(p.slice(1), p);
}
// Add insights index page
writePage('insights', '/insights');
// Add article pages
for (const article of ['measure-ai-roi-before-you-build', 'where-does-your-ai-money-go', 'ai-use-policy-small-business']) {
  writePage(`insights/${article}`, `/insights/${article}`);
}
fs.writeFileSync(path.join(DIST, '404.html'), buildPageHtml(template, '/404'));

// Delete public sitemap if exists
const publicSitemap = path.resolve('public', 'sitemap.xml');
if (fs.existsSync(publicSitemap)) {
  fs.unlinkSync(publicSitemap);
}
// Generate sitemap in dist
const sitemapEntries = [
  '/', '/services', '/products', '/systems', '/training', '/engagements', '/about', '/contact', '/insights',
  '/insights/measure-ai-roi-before-you-build',
  '/insights/where-does-your-ai-money-go',
  '/insights/ai-use-policy-small-business'
];
let sitemapXml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="https://www.sitemaps.org/schemas/sitemap/0.9">\n';
for (const urlPath of sitemapEntries) {
  const fullUrl = `https://thebayesgroup.com${urlPath}`;
  sitemapXml += '  <url><loc>' + fullUrl + '</loc>';
  // Add lastmod for articles and insights
  if (urlPath.startsWith('/insights')) {
    if (urlPath === '/insights') {
      sitemapXml += '<lastmod>2026-12-02</lastmod>';
    } else {
      sitemapXml += '<lastmod>2026-12-02</lastmod>';
    }
  }
  sitemapXml += '</url>\n';
}
sitemapXml += '</urlset>';
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml);

// React's attribute-name regex source is bundled with literal "\\uXXXX" text.
// Write those characters directly so the shipped JS holds no escape text (same RegExp).
const assets = path.join(DIST, 'assets');
if (fs.existsSync(assets)) {
  for (const f of fs.readdirSync(assets)) {
    if (!f.endsWith('.js')) continue;
    const file = path.join(assets, f);
    const src = fs.readFileSync(file, 'utf-8');
    const out = src.replace(/(["'`])(:A-Z_a-z[^"'`]*)\1/g, (m, q, body) =>
      q + body.replace(/\\\\u([0-9A-Fa-f]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16))) + q,
    );
    if (out !== src) fs.writeFileSync(file, out);
  }
}

fs.rmSync(path.resolve('dist-server'), { recursive: true, force: true });
