import * as React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppRoutes } from './App';
import { getPageMeta, NOT_FOUND_PAGE, buildJsonLd, buildSitemapXml } from './seo';
import { ARTICLES } from './content/insights';

export { buildSitemapXml, ARTICLES };
export { PAGES } from './seo';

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
  html = html.replace(/<link\s+rel="icon"[^>]*>/gi, '');
  html = html.replace(/<link\s+rel="apple-touch-icon"[^>]*>/gi, '');
  html = html.replace(/<meta\s+name="(twitter:[^"]+|theme-color|robots)"[^>]*>/gi, '');

  const meta = getPageMeta(url);
  const titleTag = `<title>${escapeAttr(meta.title)}</title>`;
  const descTag = `<meta name="description" content="${escapeAttr(meta.description)}">`;
  const ogTitle = `<meta property="og:title" content="${escapeAttr(meta.title)}">`;
  const ogDesc = `<meta property="og:description" content="${escapeAttr(meta.description)}">`;
  const isNotFound = meta.path === NOT_FOUND_PAGE.path;
  const isArticle = meta.path.startsWith('/insights/');
  const ogType = `<meta property="og:type" content="${isArticle ? 'article' : 'website'}">`;
  const OG_IMAGE = 'https://thebayesgroup.com/images/og-card.png';
  const extra = [
    `<meta property="og:image" content="${OG_IMAGE}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="The Bayes Group: evidence-driven AI, built for your business">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}">`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}">`,
    `<meta name="twitter:image" content="${OG_IMAGE}">`,
    `<meta name="theme-color" content="#10182F">`,
    `<link rel="icon" href="/favicon.ico" sizes="48x48">`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`,
  ];
  const ogUrl = `<meta property="og:url" content="${escapeAttr('https://thebayesgroup.com' + (meta.path === '/' ? '/' : meta.path))}">`;
  const ogSite = `<meta property="og:site_name" content="${escapeAttr('The Bayes Group')}">`;
  const canonical = `<link rel="canonical" href="${escapeAttr('https://thebayesgroup.com' + meta.path)}">`;
  const icon = `<link rel="icon" type="image/svg+xml" href="/favicon.svg">`;

  const tail = isNotFound
    ? [`<meta name="robots" content="noindex">`]
    : [canonical, `<script type="application/ld+json">${buildJsonLd(url)}</script>`];
  const headInsert = [titleTag, descTag, ogTitle, ogDesc, ogUrl, ogType, ogSite, ...extra, icon, ...tail].join('\n');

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
