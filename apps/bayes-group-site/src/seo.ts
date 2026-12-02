export const SITE_URL = 'https://thebayesgroup.com';
export const SITE_NAME = 'The Bayes Group';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

import { ARTICLES, getArticle } from './content/insights';

export const PAGES: PageMeta[] = [
  { path: '/', title: 'Milwaukee AI Consulting & Custom AI Development | The Bayes Group', description: 'Evidence-driven AI consulting, training and custom development for businesses in Milwaukee and across the US, led by a credentialed data scientist.' },
  { path: '/services', title: 'AI Consulting Services | The Bayes Group', description: 'AI enablement, team training and custom AI development that deliver measurable results for your business.' },
  { path: '/systems', title: 'Agentic AI Systems Engineering | The Bayes Group', description: 'Agentic and multi-system AI, designed to be observable from day one and built to be sustained by your team.' },
  { path: '/training', title: 'AI Training for Executives and Teams | The Bayes Group', description: 'Practical AI courses for executives, managers and technical teams, taught by a working data scientist.' },
  { path: '/engagements', title: 'AI Consulting Engagements for SMBs and Enterprise | The Bayes Group', description: 'Right-sized AI engagements for small and medium-sized businesses, and a premium tier for enterprise.' },
  { path: '/about', title: 'About The Bayes Group | Milwaukee AI Consultancy', description: 'Meet the founder of The Bayes Group, an AI consultancy based in Milwaukee, Wisconsin, and the values that guide our work.' },
  { path: '/contact', title: 'Contact The Bayes Group | Book an AI Consultation', description: 'Book a consultation with The Bayes Group in Milwaukee, Wisconsin, or remotely, and get a reply within one business day.' },
  { path: '/products', title: 'Posterra: Open-Source AI Control Plane | The Bayes Group', description: 'Posterra by The Bayes Group: the open-source control plane for all AI use. Build AI agents without code, and see, price and govern every AI call, in one Helm chart.' },
  { path: '/insights', title: 'AI Insights for Business Leaders | The Bayes Group', description: 'Practical, evidence-driven articles on putting AI to work: measuring ROI, controlling AI spend and writing an AI policy your team will follow.' },
];
export const NOT_FOUND_PAGE: PageMeta = {
  path: '/404',
  title: 'Page not found | The Bayes Group',
  description: 'The page you requested could not be found on The Bayes Group website.',
};

const ORG_ID = `${SITE_URL}/#organization`;
const FOUNDER_ID = `${SITE_URL}/about#founder`;
export const OG_IMAGE = `${SITE_URL}/images/og-card.png`;

export function normalizePagePath(pathname: string): string {
  let path = pathname.split('?')[0].split('#')[0];
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return path;
}

export function isArticlePath(pathname: string): boolean {
  const p = normalizePagePath(pathname);
  return p.startsWith('/insights/') && !!getArticle(p.slice('/insights/'.length));
}

export function buildJsonLd(pathname: string): string {
  const path = normalizePagePath(pathname);
  const home = PAGES.find((p) => p.path === '/')!;
  const graph: unknown[] = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon-192.png`,
      image: OG_IMAGE,
      email: 'info@thebayesgroup.com',
      description: home.description,
      address: { '@type': 'PostalAddress', addressLocality: 'Milwaukee', addressRegion: 'WI', addressCountry: 'US' },
      areaServed: [
        { '@type': 'City', name: 'Milwaukee' },
        { '@type': 'State', name: 'Wisconsin' },
        { '@type': 'Country', name: 'United States' },
      ],
      founder: { '@id': FOUNDER_ID },
      knowsAbout: ['Artificial intelligence', 'Machine learning', 'Data science', 'AI governance', 'AI training', 'Agentic AI'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      publisher: { '@id': ORG_ID },
    },
  ];
  if (path === '/about') {
    graph.push({
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: 'John Platais',
      jobTitle: 'Founder',
      worksFor: { '@id': ORG_ID },
      image: `${SITE_URL}/images/founder-john-platais.jpg`,
      url: `${SITE_URL}/about`,
    });
  } else if (path === '/products') {
    const prod = PAGES.find((p) => p.path === '/products')!;
    graph.push({
      '@type': 'SoftwareApplication',
      name: 'Posterra',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Kubernetes',
      license: 'https://www.apache.org/licenses/LICENSE-2.0',
      url: 'https://github.com/capacityspclst/posterra',
      description: prod.description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': ORG_ID },
    });
  } else if (isArticlePath(path)) {
    const a = getArticle(path.slice('/insights/'.length))!;
    const url = `${SITE_URL}/insights/${a.slug}`;
    graph.push(
      {
        '@type': 'BlogPosting',
        headline: a.title,
        description: a.description,
        datePublished: a.date,
        dateModified: a.date,
        image: OG_IMAGE,
        author: { '@type': 'Person', '@id': FOUNDER_ID, name: 'John Platais', url: `${SITE_URL}/about` },
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: url,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/insights` },
          { '@type': 'ListItem', position: 3, name: a.title, item: url },
        ],
      },
    );
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export function buildSitemapXml(): string {
  const newest = ARTICLES.map((a) => a.date).sort().reverse()[0];
  const entries: Array<{ loc: string; lastmod?: string }> = PAGES.map((p) => ({
    loc: p.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${p.path}`,
    lastmod: p.path === '/insights' ? newest : undefined,
  }));
  for (const a of ARTICLES) entries.push({ loc: `${SITE_URL}/insights/${a.slug}`, lastmod: a.date });
  const body = entries
    .map((e) => `  <url>\n    <loc>${e.loc}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ''}\n  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function getPageMeta(pathname: string): PageMeta {
  // strip query, hash, trailing slash (except root)
  let path = pathname.split('?')[0].split('#')[0];
  if (path.length > 1 && path.endsWith('/')) {
    path = path.slice(0, -1);
  }
  // direct match in PAGES
  const found = PAGES.find((p) => p.path === path);
  if (found) return found;
  // handle article pages under /insights
  if (path.startsWith('/insights/')) {
    const slug = path.slice('/insights/'.length);
    // lazy import to avoid circular? We'll import above.
    const article = getArticle(slug);
    if (article) {
      return {
        path,
        title: `${article.title} | The Bayes Group`,
        description: article.description,
      };
    }
  }
  return NOT_FOUND_PAGE;
}
