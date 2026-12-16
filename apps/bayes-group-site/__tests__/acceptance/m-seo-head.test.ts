/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as path from 'path';
import { ARTICLES } from '../../src/content/insights';
import { RELEASE } from '../../src/content/posterra';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;

const { render: serverRender, buildPageHtml } = require('../../src/entry-server');
const { getPageMeta } = require('../../src/seo');

const ROOT = path.resolve(__dirname, '..', '..');
const TEMPLATE = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const SITE = 'https://thebayesgroup.com';
const OG_IMAGE = 'https://thebayesgroup.com/images/og-card.png';
// Since 2026-12-08 the free tools and the skill article have their own share cards.
const SKILL_OG = { src: 'https://thebayesgroup.com/images/og-skill-builder.png', alt: 'Free AI skill builder from The Bayes Group' };
const KITS_OG = { src: 'https://thebayesgroup.com/images/og-starter-kits.png', alt: 'Free AI agent starter kits from The Bayes Group' };
const OG_SPECIAL: Record<string, { src: string; alt: string }> = {
  '/tools': SKILL_OG,
  '/tools/skill-builder': SKILL_OG,
  '/insights/how-to-write-an-ai-skill': SKILL_OG,
  '/posterra/starter-kits': KITS_OG,
};
const ogFor = (p: string) => OG_SPECIAL[p] ?? { src: OG_IMAGE, alt: 'The Bayes Group: evidence-driven AI, built for your business' };
const HOME_D =
  'AI consulting, custom development and AI operations in Milwaukee and across the US: we build AI systems and help you track, govern and cut AI spend.';

const ARTS: any[] = ARTICLES as any[];
const ARTICLE_PATHS = ARTS.map((a) => `/insights/${a.slug}`);
const NORMAL = ['/', '/services', '/posterra', '/systems', '/training', '/engagements', '/about', '/contact', '/insights'];
const ALL = [...NORMAL, ...ARTICLE_PATHS];
const WITH_404 = [...ALL, '/404'];

function parse(html: string): Document {
  return new DOMParser().parseFromString(html, 'text/html');
}
function build(url: string): { html: string; doc: Document } {
  const html = buildPageHtml(TEMPLATE, url);
  return { html, doc: parse(html) };
}
function metaContents(doc: Document, key: string): string[] {
  return Array.from(doc.querySelectorAll('meta'))
    .filter((m) => m.getAttribute('property') === key || m.getAttribute('name') === key)
    .map((m) => m.getAttribute('content') || '');
}
function one(doc: Document, key: string, url: string): string {
  const c = metaContents(doc, key);
  if (c.length !== 1) throw new Error(`${url}: expected exactly one meta ${key}, found ${c.length}`);
  return c[0];
}
function links(doc: Document, rel: string): Element[] {
  return Array.from(doc.querySelectorAll('link')).filter((l) =>
    (l.getAttribute('rel') || '').toLowerCase().split(/\s+/).includes(rel),
  );
}
function ldBlocks(html: string): string[] {
  const out: string[] = [];
  const re = /<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) out.push(m[1]);
  return out;
}
function graph(url: string): any[] {
  const { html, doc } = build(url);
  const head = doc.head.querySelectorAll('script[type="application/ld+json"]');
  expect(head).toHaveLength(1);
  const blocks = ldBlocks(html);
  expect(blocks).toHaveLength(1);
  const json = JSON.parse(blocks[0]);
  expect(json['@context']).toBe('https://schema.org');
  expect(Array.isArray(json['@graph'])).toBe(true);
  return json['@graph'];
}

const ORG = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': 'https://thebayesgroup.com/#organization',
  name: 'The Bayes Group',
  legalName: 'The Bayes Group LLC',
  url: 'https://thebayesgroup.com/',
  logo: 'https://thebayesgroup.com/icon-192.png',
  image: 'https://thebayesgroup.com/images/og-card.png',
  email: 'info@thebayesgroup.com',
  description: HOME_D,
  address: { '@type': 'PostalAddress', addressLocality: 'Milwaukee', addressRegion: 'WI', addressCountry: 'US' },
  areaServed: [
    { '@type': 'City', name: 'Milwaukee' },
    { '@type': 'State', name: 'Wisconsin' },
    { '@type': 'Country', name: 'United States' },
  ],
  founder: { '@id': 'https://thebayesgroup.com/about#founder' },
  sameAs: ['https://www.linkedin.com/company/the-bayes-group/'],
  knowsAbout: [
    'Artificial intelligence',
    'Machine learning',
    'Data science',
    'AI governance',
    'AI training',
    'Agentic AI',
    'AI operations',
    'AI cost management',
  ],
};
const WEBSITE = {
  '@type': 'WebSite',
  '@id': 'https://thebayesgroup.com/#website',
  name: 'The Bayes Group',
  url: 'https://thebayesgroup.com/',
  publisher: { '@id': 'https://thebayesgroup.com/#organization' },
};
const PERSON = {
  '@type': 'Person',
  '@id': 'https://thebayesgroup.com/about#founder',
  name: 'John Platais',
  jobTitle: 'Founder',
  worksFor: { '@id': 'https://thebayesgroup.com/#organization' },
  image: 'https://thebayesgroup.com/images/founder-john-platais.jpg',
  url: 'https://thebayesgroup.com/about',
};

const typeKey = (n: any) => (Array.isArray(n['@type']) ? n['@type'].join('+') : n['@type']);

describe('social and icon head tags', () => {
  test.each(WITH_404)('%s has og:image tags and twitter card', (url) => {
    const { doc } = build(url);
    expect(one(doc, 'og:image', url)).toBe(ogFor(url).src);
    expect(one(doc, 'og:image:width', url)).toBe('1200');
    expect(one(doc, 'og:image:height', url)).toBe('630');
    expect(one(doc, 'og:image:alt', url)).toBe(ogFor(url).alt);
    expect(one(doc, 'twitter:card', url)).toBe('summary_large_image');
    expect(one(doc, 'twitter:title', url)).toBe(one(doc, 'og:title', url));
    expect(one(doc, 'twitter:description', url)).toBe(one(doc, 'og:description', url));
    expect(one(doc, 'twitter:image', url)).toBe(one(doc, 'og:image', url));
    const tc = Array.from(doc.querySelectorAll('meta')).find((m) => m.getAttribute('name') === 'twitter:card');
    expect(tc).toBeTruthy();
  });

  test.each(WITH_404)('%s has icons and theme-color', (url) => {
    const { doc } = build(url);
    const icons = links(doc, 'icon');
    const svg = icons.filter(
      (l) => l.getAttribute('href') === '/favicon.svg' && l.getAttribute('type') === 'image/svg+xml',
    );
    expect(svg).toHaveLength(1);
    const ico = icons.filter((l) => l.getAttribute('href') === '/favicon.ico' && l.getAttribute('sizes') === '48x48');
    expect(ico).toHaveLength(1);
    const apple = links(doc, 'apple-touch-icon').filter((l) => l.getAttribute('href') === '/apple-touch-icon.png');
    expect(apple).toHaveLength(1);
    expect(one(doc, 'theme-color', url)).toBe('#10182F');
  });

  test.each(ARTICLE_PATHS)('%s has og:type article', (url) => {
    expect(one(build(url).doc, 'og:type', url)).toBe('article');
  });

  test.each([...NORMAL, '/404'])('%s has og:type website', (url) => {
    expect(one(build(url).doc, 'og:type', url)).toBe('website');
  });

  test.each([
    ['/insights', 'AI Insights for Business Leaders | The Bayes Group', `${SITE}/insights`],
    ...ARTS.map((a) => [`/insights/${a.slug}`, `${a.title} | The Bayes Group`, `${SITE}/insights/${a.slug}`]),
  ])('%s has its title, description, canonical and og:url', (url, title, canonical) => {
    const { doc } = build(url);
    const titles = doc.querySelectorAll('title');
    expect(titles).toHaveLength(1);
    expect((titles[0].textContent || '').trim()).toBe(title);
    const d = (getPageMeta(url) as any).description;
    expect(one(doc, 'description', url)).toBe(d);
    expect(one(doc, 'og:description', url)).toBe(d);
    const canon = links(doc, 'canonical');
    expect(canon).toHaveLength(1);
    expect(canon[0].getAttribute('href')).toBe(canonical);
    expect(one(doc, 'og:url', url)).toBe(canonical);
  });

  test('article descriptions are the article descriptions', () => {
    for (const a of ARTS) {
      const url = `/insights/${a.slug}`;
      const { doc } = build(url);
      expect(one(doc, 'description', url)).toBe(a.description);
      expect(one(doc, 'og:description', url)).toBe(a.description);
    }
  });
});

describe('404 head', () => {
  test('no canonical, robots noindex, no JSON-LD, title unchanged', () => {
    const { html, doc } = build('/404');
    expect(links(doc, 'canonical')).toHaveLength(0);
    expect(one(doc, 'robots', '/404')).toBe('noindex');
    expect(doc.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(0);
    expect(ldBlocks(html)).toHaveLength(0);
    expect((doc.querySelector('title')!.textContent || '').trim()).toBe('Page not found | The Bayes Group');
  });
});

describe('JSON-LD structured data', () => {
  test.each(ALL)('%s has one JSON-LD block with organization and website', (url) => {
    const g2 = graph(url);
    const org = g2.find((n) => n['@id'] === 'https://thebayesgroup.com/#organization');
    expect(org).toEqual(ORG);
    const site = g2.find((n) => n['@id'] === 'https://thebayesgroup.com/#website');
    expect(site).toEqual(WEBSITE);
  });

  test.each(ALL)('%s JSON-LD has no raw "<" and is not rendered by React', (url) => {
    const { html } = build(url);
    for (const b of ldBlocks(html)) expect(b).not.toContain('<');
    const markup: string = serverRender(url);
    expect(markup).not.toContain('ld+json');
    const root = parse(html).getElementById('root')!;
    expect(root.querySelectorAll('script')).toHaveLength(0);
  });

  test.each(ALL)('%s has no other inline scripts and no style attributes', (url) => {
    const { doc } = build(url);
    const inline = Array.from(doc.querySelectorAll('script')).filter((s) => !s.getAttribute('src'));
    expect(inline).toHaveLength(1);
    expect(inline[0].getAttribute('type')).toBe('application/ld+json');
    expect(doc.querySelectorAll('[style]')).toHaveLength(0);
  });

  test.each(['/', '/services', '/systems', '/training', '/engagements', '/contact', '/insights'])(
    '%s graph holds only the organization and website',
    (url) => {
      expect(graph(url).map(typeKey).sort()).toEqual(['Organization+ProfessionalService', 'WebSite'].sort());
    },
  );

  test('/about adds the founder', () => {
    const g2 = graph('/about');
    expect(g2).toHaveLength(3);
    expect(g2.find((n) => n['@type'] === 'Person')).toEqual(PERSON);
  });

  test('/posterra adds Posterra', () => {
    const g2 = graph('/posterra');
    expect(g2).toHaveLength(3);
    expect(g2.find((n) => n['@type'] === 'SoftwareApplication')).toEqual({
      '@type': 'SoftwareApplication',
      name: 'Posterra',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Kubernetes',
      softwareVersion: RELEASE.version,
      license: 'https://www.apache.org/licenses/LICENSE-2.0',
      url: 'https://github.com/capacityspclst/posterra',
      description: (getPageMeta('/posterra') as any).description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': 'https://thebayesgroup.com/#organization' },
    });
  });

  test.each(ARTS.map((a) => [a.slug]))('article %s has BlogPosting and BreadcrumbList', (slug) => {
    const a = ARTS.find((x) => x.slug === slug);
    const url = `${SITE}/insights/${slug}`;
    const g2 = graph(`/insights/${slug}`);
    expect(g2.map(typeKey).sort()).toEqual(
      ['Organization+ProfessionalService', 'WebSite', 'BlogPosting', 'BreadcrumbList'].sort(),
    );
    expect(g2.find((n) => n['@type'] === 'BlogPosting')).toEqual({
      '@type': 'BlogPosting',
      headline: a.title,
      description: a.description,
      datePublished: a.date,
      dateModified: a.date,
      image: ogFor(`/insights/${slug}`).src,
      author: {
        '@type': 'Person',
        '@id': 'https://thebayesgroup.com/about#founder',
        name: 'John Platais',
        url: 'https://thebayesgroup.com/about',
      },
      publisher: { '@id': 'https://thebayesgroup.com/#organization' },
      mainEntityOfPage: url,
    });
    const bc = g2.find((n) => n['@type'] === 'BreadcrumbList');
    const items = (bc.itemListElement as any[])
      .slice()
      .sort((x, y) => x.position - y.position)
      .map((i) => [i.position, i.name, i.item]);
    expect(items).toEqual([
      [1, 'Home', 'https://thebayesgroup.com/'],
      [2, 'Insights', 'https://thebayesgroup.com/insights'],
      [3, a.title, url],
    ]);
  });
});
