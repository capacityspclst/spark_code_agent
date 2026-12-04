export const SITE_NAME = 'The Bayes Group';
export const TAGLINE = 'Evidence-driven AI, built for your business.';
export const FOOTER_LINE = 'AI enablement, training, custom development and AI operations.';
export const LOCATION_LINE = 'Based in Milwaukee, Wisconsin. Working with clients across the US.';
export const COPYRIGHT = '\u00a9 2026 The Bayes Group';
export const CONTACT_EMAIL = 'info@thebayesgroup.com';
export type NavItem = { label: string; to: string; children?: { label: string; to: string; description?: string }[]; match?: string[] };

// Primary navigation. Solutions and Industries join in Phase 3; Posterra moves to /posterra in Phase 4.
export const NAV: NavItem[] = [
  {
    label: 'Services',
    to: '/services',
    match: ['/services', '/engagements', '/systems'],
    children: [
      { label: 'All services', to: '/services', description: 'The four ways we help' },
      { label: 'AI Operations', to: '/services#ai-operations', description: 'See, control and cut AI spend' },
      { label: 'Custom Development', to: '/services#custom-development', description: 'Agents, RAG and predictive systems' },
      { label: 'AI Enablement', to: '/services#enablement', description: 'Readiness, use cases, roadmap' },
      { label: 'Engagements', to: '/engagements', description: 'How to work with us' },
      { label: 'How we build', to: '/systems', description: 'Our engineering approach' },
    ],
  },
  { label: 'Posterra', to: '/products', match: ['/products', '/posterra'] },
  { label: 'Training', to: '/training' },
  { label: 'Insights', to: '/insights' },
  { label: 'About', to: '/about' },
];

// Flat list of every page reachable from the header (used by the mobile menu and tests).
export const NAV_LINKS = NAV.flatMap((n) => [
  { label: n.label, to: n.to },
  ...(n.children ?? []).filter((c) => c.to !== n.to).map((c) => ({ label: c.label, to: c.to })),
]);

export const CTA = { label: 'Book a consultation', to: '/contact' };

export const PAGE_TITLES = {
  home: 'Milwaukee AI Consulting & Custom AI Development | The Bayes Group',
  services: 'AI Consulting Services | The Bayes Group',
  products: 'Posterra: Open-Source AI Control Plane | The Bayes Group',
  systems: 'Agentic AI Systems Engineering | The Bayes Group',
  engagements: 'AI Consulting Engagements for SMBs and Enterprise | The Bayes Group',
  training: 'AI Training for Executives and Teams | The Bayes Group',
  about: 'About The Bayes Group | Milwaukee AI Consultancy',
  contact: 'Contact The Bayes Group | Book an AI Consultation',
  insights: 'AI Insights for Business Leaders | The Bayes Group',
  notFound: 'Page not found | The Bayes Group',
};

function normalizePath(pathname: string): string {
  // Remove query and hash
  const withoutQuery = pathname.split('?')[0];
  const base = withoutQuery.split('#')[0];
  // Ensure trailing slash removal
  return base.endsWith('/') && base !== '/' ? base.slice(0, -1) : base;
}

import { getArticle } from './insights';

export function getPageTitle(pathname: string): string {
  const path = normalizePath(pathname);
  switch (path) {
    case '/':
      return PAGE_TITLES.home;
    case '/services':
      return PAGE_TITLES.services;
    case '/systems':
      return PAGE_TITLES.systems;
    case '/training':
      return PAGE_TITLES.training;
    case '/engagements':
      return PAGE_TITLES.engagements;
    case '/about':
      return PAGE_TITLES.about;
    case '/contact':
      return PAGE_TITLES.contact;
    case '/products':
      return PAGE_TITLES.products;
    case '/insights':
      return PAGE_TITLES.insights;
    default:
      // check article
      if (path.startsWith('/insights/')) {
        const slug = path.slice('/insights/'.length);
        const article = getArticle(slug);
        if (article) return `${article.title} | The Bayes Group`;
      }
      return PAGE_TITLES.notFound;
  }
}
