/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as path from 'path';
import { getPageTitle } from '../../src/content/site';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { render: serverRender, buildPageHtml } = require('../../src/entry-server');
const { getPageMeta, NOT_FOUND_PAGE } = require('../../src/seo');

const ROOT = path.resolve(__dirname, '..', '..');
const TEMPLATE = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const SITE = 'https://thebayesgroup.com';
const NOT_FOUND_TITLE = 'Page not found | The Bayes Group';

const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

const PAGES: Array<[string, string]> = [
  ['/', 'AI that works. Evidence that proves it.'],
  ['/services', 'Services'],
  ['/posterra', 'One control plane for your AI ecosystem.'],
  ['/systems', 'Systems engineering'],
  ['/training', 'Training'],
  ['/engagements', 'Engagements'],
  ['/about', 'About'],
  ['/contact', 'Book a consultation'],
];

describe('getPageTitle', () => {
  test.each([
    ['/services/', '/services'],
    ['/services#training', '/services'],
    ['/systems/', '/systems'],
    ['/training?x=1', '/training'],
    ['/posterra#posterra', '/posterra'],
    ['/engagements#enterprise', '/engagements'],
    ['/about/', '/about'],
  ])('pinned: getPageTitle ignores trailing slash, query and hash (%s same as %s)', (input, base) => {
    expect(getPageTitle(input)).toBe(getPageTitle(base));
    expect(getPageTitle(input)).not.toBe(NOT_FOUND_TITLE);
  });

  test.each(['/does-not-exist', '/services/extra', '/posterra/extra', '/about/team', '/404', '/SERVICES'])(
    'pinned: getPageTitle returns the not-found title for %s',
    (p) => {
      expect(getPageTitle(p)).toBe(NOT_FOUND_TITLE);
    },
  );

  test('pinned: getPageTitle gives each existing page its own non-404 title', () => {
    const titles = PAGES.map(([p]) => getPageTitle(p));
    for (const t of titles) expect(t).not.toBe(NOT_FOUND_TITLE);
    expect(new Set(titles).size).toBe(titles.length);
  });
});

function parseMarkup(markup: string): HTMLElement {
  const doc = new DOMParser().parseFromString(`<div id="root">${markup}</div>`, 'text/html');
  return doc.getElementById('root') as HTMLElement;
}

describe('render', () => {
  test.each(PAGES)('pinned: render(%s) returns a full page with header, one main, footer and h1', (url, h1) => {
    const out = serverRender(url);
    expect(typeof out).toBe('string');
    const root = parseMarkup(out);
    expect(root.querySelector('header')).not.toBeNull();
    expect(root.querySelectorAll('main')).toHaveLength(1);
    expect(root.querySelector('footer')).not.toBeNull();
    const h1s = root.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(norm(h1s[0].textContent)).toBe(h1);
    expect(root.querySelectorAll('script')).toHaveLength(0);
    expect(root.querySelectorAll('[style]')).toHaveLength(0);
  });

  test.each(['/no-such-page', '/services/extra', '/404'])(
    'pinned: render(%s) shows the not-found page with a link home',
    (url) => {
      const root = parseMarkup(serverRender(url));
      const main = root.querySelector('main')!;
      expect(norm(main.querySelector('h1')!.textContent)).toBe('Page not found');
      expect(Array.from(main.querySelectorAll('a')).some((a) => a.getAttribute('href') === '/')).toBe(true);
    },
  );

  test('pinned: render ignores query and hash when choosing the page', () => {
    expect(norm(parseMarkup(serverRender('/services#training')).querySelector('h1')!.textContent)).toBe('Services');
    expect(norm(parseMarkup(serverRender('/training?x=1')).querySelector('h1')!.textContent)).toBe('Training');
  });
});

function build(url: string): Document {
  return new DOMParser().parseFromString(buildPageHtml(TEMPLATE, url), 'text/html');
}
function metas(doc: Document, key: string): string[] {
  return Array.from(doc.querySelectorAll('meta'))
    .filter((m) => m.getAttribute('property') === key || m.getAttribute('name') === key)
    .map((m) => m.getAttribute('content') || '');
}
function canonicals(doc: Document): string[] {
  return Array.from(doc.querySelectorAll('link'))
    .filter((l) => (l.getAttribute('rel') || '').split(/\s+/).includes('canonical'))
    .map((l) => l.getAttribute('href') || '');
}

describe('buildPageHtml', () => {
  test.each(PAGES.map(([p]) => [p]))(
    'pinned: buildPageHtml(%s) writes one title, description, og tags and canonical from src/seo.ts',
    (url) => {
      const meta: any = getPageMeta(url);
      const doc = build(url);
      const titles = doc.querySelectorAll('title');
      expect(titles).toHaveLength(1);
      expect(titles[0].textContent).toBe(meta.title);
      expect(metas(doc, 'description')).toEqual([meta.description]);
      expect(metas(doc, 'og:title')).toEqual([meta.title]);
      expect(metas(doc, 'og:description')).toEqual([meta.description]);
      expect(metas(doc, 'og:site_name')).toEqual(['The Bayes Group']);
      const expected = url === '/' ? `${SITE}/` : `${SITE}${url}`;
      expect(canonicals(doc)).toEqual([expected]);
      expect(metas(doc, 'og:url')).toEqual([expected]);
    },
  );

  test('pinned: buildPageHtml normalizes a trailing slash or hash in the url', () => {
    for (const url of ['/services/', '/services#training']) {
      const doc = build(url);
      expect(doc.querySelector('title')!.textContent).toBe((getPageMeta('/services') as any).title);
      expect(canonicals(doc)).toEqual([`${SITE}/services`]);
      expect(norm(doc.getElementById('root')!.querySelector('h1')!.textContent)).toBe('Services');
    }
  });

  test.each(['/', '/systems'])('pinned: buildPageHtml(%s) strips svg titles so the document has one title', (url) => {
    const doc = build(url);
    expect(doc.querySelectorAll('title')).toHaveLength(1);
    expect(doc.querySelector('title')!.parentElement!.tagName).toBe('HEAD');
  });

  test('pinned: buildPageHtml keeps html lang, viewport and template module scripts', () => {
    const tdoc = new DOMParser().parseFromString(TEMPLATE, 'text/html');
    const srcs = (d: Document) =>
      Array.from(d.querySelectorAll('script[type="module"]')).map((s) => s.getAttribute('src'));
    for (const [url] of PAGES) {
      const doc = build(url);
      expect(doc.documentElement.getAttribute('lang')).toBe('en');
      expect(metas(doc, 'viewport')).toHaveLength(1);
      expect(srcs(doc)).toEqual(srcs(tdoc));
    }
  });

  test('pinned: buildPageHtml for an unknown url uses the not-found title, description and page', () => {
    const doc = build('/no-such-page');
    expect(doc.querySelectorAll('title')).toHaveLength(1);
    expect(doc.querySelector('title')!.textContent).toBe(NOT_FOUND_TITLE);
    expect(metas(doc, 'description')).toEqual([(NOT_FOUND_PAGE as any).description]);
    expect(norm(doc.getElementById('root')!.querySelector('h1')!.textContent)).toBe('Page not found');
  });
});
