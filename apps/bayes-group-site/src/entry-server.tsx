import * as React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppRoutes } from './App';
import { getPageMeta, NOT_FOUND_PAGE, buildJsonLd, isArticlePath, OG_IMAGE } from './seo';

export { buildSitemapXml } from './seo';
export { ARTICLES } from './content/insights';

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  );
}

function escapeAttr(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function buildPageHtml(template: string, url: string): string {
  // remove existing meta tags etc.
  let html = template.replace(/<title[^>]*>.*?<\/title>/s, '');
  html = html.replace(/<meta\s+name="description"[^>]*>/gi, '');
  html = html.replace(/<meta\s+property="og:[^"]+"[^>]*>/gi, '');
  html = html.replace(/<link\s+rel="canonical"[^>]*>/gi, '');
  html = html.replace(/<link\s+rel="(?:icon|apple-touch-icon)"[^>]*>/gi, '');
  html = html.replace(/<meta\s+name="(?:twitter:[^"]+|theme-color|robots)"[^>]*>/gi, '');

  const meta = getPageMeta(url);
  const is404 = meta.path === NOT_FOUND_PAGE.path;
  const isArticle = isArticlePath(meta.path);
  const titleTag = `<title>${escapeAttr(meta.title)}</title>`;
  const descTag = `<meta name="description" content="${escapeAttr(meta.description)}">`;
  const ogTitle = `<meta property="og:title" content="${escapeAttr(meta.title)}">`;
  const ogDesc = `<meta property="og:description" content="${escapeAttr(meta.description)}">`;
  const ogType = `<meta property="og:type" content="${isArticle ? 'article' : 'website'}">`;
  const ogUrl = `<meta property="og:url" content="${escapeAttr('https://thebayesgroup.com' + (meta.path === '/' ? '/' : meta.path))}">`;
  const ogSite = `<meta property="og:site_name" content="${escapeAttr('The Bayes Group')}">`;
  const canonical = is404
    ? `<meta name="robots" content="noindex">`
    : `<link rel="canonical" href="${escapeAttr('https://thebayesgroup.com' + meta.path)}">`;
  const icons = [
    `<link rel="icon" type="image/svg+xml" href="/favicon.svg">`,
    `<link rel="icon" href="/favicon.ico" sizes="48x48">`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`,
    `<meta name="theme-color" content="#0B1F3A">`,
  ];
  const social = [
    `<meta property="og:image" content="${OG_IMAGE}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${escapeAttr('The Bayes Group: evidence-driven AI, built for your business')}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}">`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}">`,
    `<meta name="twitter:image" content="${OG_IMAGE}">`,
  ];
  const ld = is404 ? [] : [`<script type="application/ld+json">${buildJsonLd(meta.path)}</script>`];

  const headInsert = [titleTag, descTag, ogTitle, ogDesc, ogUrl, ogType, ogSite, ...social, canonical, ...icons, ...ld].join('\n');

  // Insert before </head>
  html = html.replace('</head>', `${headInsert}\n</head>`);

  // Insert rendered content into #root
  const rendered = render(url);
  // Remove any <title> elements inside SVGs to avoid duplicate <title> tags in the document head.
  const sanitized = rendered.replace(/<svg[^>]*>[\s\S]*?<\/svg>/g, (svg) =>
    svg.replace(/<title[^>]*>.*?<\/title>/gi, ''),
  );
  html = html.replace('<div id="root"></div>', `<div id="root">${sanitized}</div>`);

  return html;
}
