export const SITE_URL = 'https://thebayesgroup.com';
export const SITE_NAME = 'The Bayes Group';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/the-bayes-group/';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

import { getArticle } from './content/insights';
import { POSTERRA_CODE } from './content/posterraCode';
import { RELEASE } from './content/posterra';

export const PAGES: PageMeta[] = [
  { path: '/', title: 'Milwaukee AI Consulting & Custom AI Development | The Bayes Group', description: 'AI consulting, custom development and AI operations in Milwaukee and across the US: we build AI systems and help you track, govern and cut AI spend.' },
  { path: '/solutions', title: 'AI Solutions by Business Problem | The Bayes Group', description: 'Start from the business problem, from AI spend you cannot see to a prototype that will not reach production, and find the service and the engagement that solve it.' },
  { path: '/industries', title: 'AI for Manufacturing, Financial and Professional Services | The Bayes Group', description: 'Where AI helps in manufacturing, financial services, professional services, retail and distribution, and small and medium-sized businesses.' },
  { path: '/services', title: 'AI Consulting Services | The Bayes Group', description: 'Fractional AI leadership, AI FinOps and governance, agentic AI engineering and Posterra implementation, plus AI training for your teams.' },
  { path: '/services/fractional-ai-leadership', title: 'Fractional Chief AI Officer and AI Strategy | The Bayes Group', description: 'Senior AI leadership without a full-time hire: opportunity assessment, use-case prioritization, roadmap, operating model, vendor evaluation and delivery oversight.' },
  { path: '/services/ai-finops-governance', title: 'AI FinOps and AI Governance Services | The Bayes Group', description: 'See, control and cut AI spend: inventory, chargeback, model routing, data-protection policies and compliance evidence, once or every month.' },
  { path: '/services/agentic-ai-engineering', title: 'Agentic AI Engineering and Automation | The Bayes Group', description: 'Working AI agents, workflow automation, document processing and copilots, integrated with your systems, evaluated and ready to run.' },
  { path: '/services/posterra-implementation', title: 'Posterra Implementation and Support | The Bayes Group', description: 'Posterra deployed on your Kubernetes, connected to your identity provider, models and business systems, with dashboards, policies and training.' },
  { path: '/systems', title: 'Agentic AI Systems Engineering | The Bayes Group', description: 'Agentic and multi-system AI, designed to be observable from day one and built to be sustained by your team.' },
  { path: '/training', title: 'AI Training for Executives and Teams | The Bayes Group', description: 'AI training for executives, managers and technical teams, fully customized to your needs and presented by trained, professional educators.' },
  { path: '/engagements', title: 'AI Consulting Engagements for SMBs and Enterprise | The Bayes Group', description: 'Ways to work with The Bayes Group: workshops and assessments to start, accelerators to build, and monthly leadership and operations to run.' },
  { path: '/about', title: 'About The Bayes Group | Milwaukee AI Consultancy', description: 'The Bayes Group is an AI consultancy based in Milwaukee, Wisconsin: senior-led engagements, the expertise each project needs, and the values that guide our work.' },
  { path: '/contact', title: 'Contact The Bayes Group | Book an AI Consultation', description: 'Book a consultation with The Bayes Group in Milwaukee, Wisconsin, or remotely, and get a reply within one business day.' },
  { path: '/posterra', title: 'Posterra: Open-Source AI Control Plane | The Bayes Group', description: 'Posterra is one open-source control plane for your AI ecosystem: build agents, connect local and cloud models, and observe, govern and optimize AI in one Helm chart.' },
  { path: '/posterra/capabilities', title: 'Posterra Capabilities: Build, Connect, Observe, Govern, Optimize | The Bayes Group', description: 'Every Posterra capability that ships today, from the agent builder and AI gateway to policies, the AI ledger and compliance evidence, with its documentation and roadmap.' },
  { path: '/posterra/architecture', title: 'Posterra Architecture, Deployment and Integrations | The Bayes Group', description: 'How Posterra sits between your people, models and systems, what it needs to see each part, where it runs, and what it connects to.' },
  { path: '/posterra/code', title: 'Posterra Code: Free AI Coding Agent for VS Code | The Bayes Group', description: 'Download Posterra Code, a free, open-source coding agent for VS Code that shows its plan and asks before each change, with your own model key or through Posterra.' },
  { path: '/posterra/starter-kits', title: 'Free AI Agent Starter Kits for Langflow | The Bayes Group', description: 'Build an AI agent in your browser and download it as a free, demonstration-only starter kit for Langflow, the open-source builder inside Posterra Studio.' },
  { path: '/tools', title: 'Free AI Tools: Skill Builder and Agent Starter Kits | The Bayes Group', description: 'Free tools that run in your browser: build AI skills for Claude, Codex, Copilot, Cursor and Gemini CLI, or download an AI agent starter kit for Langflow.' },
  { path: '/tools/skill-builder', title: 'Free AI Skill Builder for Claude, Codex, Copilot and Cursor | The Bayes Group', description: 'Build an AI skill for Claude, OpenAI Codex, GitHub Copilot, Cursor or Gemini CLI for free in your browser, with live checks for clarity, size and security.' },
  { path: '/privacy', title: 'Privacy Notice | The Bayes Group', description: 'What The Bayes Group collects through this website, why, who it is shared with and how to ask us to see or delete it.' },
  { path: '/insights', title: 'AI Insights for Business Leaders | The Bayes Group', description: 'What independent research says about AI returns, shadow AI, security, regulation and AI spend, plus practical articles on measuring ROI, controlling AI spend and writing an AI policy.' },
];
export const NOT_FOUND_PAGE: PageMeta = {
  path: '/404',
  title: 'Page not found | The Bayes Group',
  description: 'The page you requested could not be found on The Bayes Group website.',
};

import { ARTICLES } from './content/insights';

const ORG_ID = `${SITE_URL}/#organization`;
const FOUNDER_ID = `${SITE_URL}/about#founder`;
const OG_IMAGE = `${SITE_URL}/images/og-card.png`;

/** The picture shown when a page is shared (1200 x 630). Pages not listed use the site card. */
export const OG_DEFAULT = { src: OG_IMAGE, alt: 'The Bayes Group: evidence-driven AI, built for your business' };
const OG_PAGES: Record<string, { src: string; alt: string }> = {
  '/tools': { src: `${SITE_URL}/images/og-skill-builder.png`, alt: 'Free AI skill builder from The Bayes Group' },
  '/tools/skill-builder': { src: `${SITE_URL}/images/og-skill-builder.png`, alt: 'Free AI skill builder from The Bayes Group' },
  '/insights/how-to-write-an-ai-skill': { src: `${SITE_URL}/images/og-skill-builder.png`, alt: 'Free AI skill builder from The Bayes Group' },
  '/posterra/starter-kits': { src: `${SITE_URL}/images/og-starter-kits.png`, alt: 'Free AI agent starter kits from The Bayes Group' },
};
export function ogImageFor(path: string): { src: string; alt: string } {
  return OG_PAGES[path] ?? OG_DEFAULT;
}

/** The free tools, described as web applications for search engines. */
const WEB_APPS: Record<string, { name: string; category: string }> = {
  '/tools/skill-builder': { name: 'AI Skill Builder', category: 'DeveloperApplication' },
  '/posterra/starter-kits': { name: 'AI Agent Starter Kit Builder', category: 'DeveloperApplication' },
};

export function buildJsonLd(pathname: string): string {
  const meta = getPageMeta(pathname);
  const home = PAGES.find((p) => p.path === '/')!;
  const graph: Record<string, unknown>[] = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG_ID,
      name: SITE_NAME,
      legalName: 'The Bayes Group LLC',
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
      sameAs: [LINKEDIN_URL],
      knowsAbout: ['Artificial intelligence', 'Machine learning', 'Data science', 'AI governance', 'AI training', 'Agentic AI', 'AI operations', 'AI cost management'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      publisher: { '@id': ORG_ID },
    },
  ];
  if (meta.path === '/about') {
    graph.push({
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: 'John Platais',
      jobTitle: 'Founder',
      worksFor: { '@id': ORG_ID },
      image: `${SITE_URL}/images/founder-john-platais.jpg`,
      url: `${SITE_URL}/about`,
    });
  } else if (meta.path === '/posterra') {
    graph.push({
      '@type': 'SoftwareApplication',
      name: 'Posterra',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Kubernetes',
      softwareVersion: RELEASE.version,
      license: 'https://www.apache.org/licenses/LICENSE-2.0',
      url: 'https://github.com/capacityspclst/posterra',
      description: meta.description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': ORG_ID },
    });
  } else if (meta.path === '/posterra/code') {
    graph.push({
      '@type': 'SoftwareApplication',
      name: 'Posterra Code',
      applicationCategory: 'DeveloperApplication',
      applicationSubCategory: 'VS Code extension',
      operatingSystem: 'Windows, macOS, Linux (VS Code 1.90 or later)',
      softwareVersion: POSTERRA_CODE.version,
      downloadUrl: POSTERRA_CODE.vsix,
      license: 'https://www.apache.org/licenses/LICENSE-2.0',
      url: `${SITE_URL}${meta.path}`,
      description: meta.description,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': ORG_ID },
    });
  } else if (WEB_APPS[meta.path]) {
    graph.push({
      '@type': 'WebApplication',
      name: WEB_APPS[meta.path].name,
      applicationCategory: WEB_APPS[meta.path].category,
      operatingSystem: 'Any (runs in a web browser)',
      browserRequirements: 'Requires JavaScript',
      url: `${SITE_URL}${meta.path}`,
      description: meta.description,
      image: ogImageFor(meta.path).src,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': ORG_ID },
    });
  } else if (meta.path.startsWith('/insights/')) {
    const article = getArticle(meta.path.slice('/insights/'.length));
    if (article) {
      const url = `${SITE_URL}${meta.path}`;
      graph.push({
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.description,
        datePublished: article.date,
        dateModified: article.date,
        image: ogImageFor(meta.path).src,
        author: { '@type': 'Person', '@id': FOUNDER_ID, name: 'John Platais', url: `${SITE_URL}/about` },
        publisher: { '@id': ORG_ID },
        mainEntityOfPage: url,
      });
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE_URL}/insights` },
          { '@type': 'ListItem', position: 3, name: article.title, item: url },
        ],
      });
    }
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

export function buildSitemapXml(): string {
  const newest = ARTICLES.map((a) => a.date).sort().slice(-1)[0];
  const urls: { loc: string; lastmod?: string }[] = [];
  for (const p of PAGES) {
    urls.push({
      loc: p.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${p.path}`,
      lastmod: p.path === '/insights' ? newest : undefined,
    });
  }
  for (const a of ARTICLES) urls.push({ loc: `${SITE_URL}/insights/${a.slug}`, lastmod: a.date });
  const body = urls
    .map((u) => `  <url>\n    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}\n  </url>`)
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
