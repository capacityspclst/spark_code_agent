export const SITE_NAME = 'The Bayes Group';
export const TAGLINE = 'Evidence-driven AI, built for your business.';
export const FOOTER_LINE = 'Fractional AI leadership, AI FinOps and governance, agentic AI engineering and training.';
export const LOCATION_LINE = 'Based in Milwaukee, Wisconsin. Working with clients across the US.';
export const COPYRIGHT = '\u00a9 2026 The Bayes Group LLC';
export const CONTACT_EMAIL = 'info@thebayesgroup.com';
export { LINKEDIN_URL } from '../seo';
export type NavItem = { label: string; to: string; children?: { label: string; to: string; description?: string }[]; match?: string[] };

// Primary navigation. Industries sits under Solutions. Posterra lives at /posterra (Phase 4). Free tools added 2026-12-08.
export const NAV: NavItem[] = [
  {
    label: 'Solutions',
    to: '/solutions',
    match: ['/solutions', '/industries'],
    children: [
      { label: 'By problem', to: '/solutions', description: 'Start from what is in front of you' },
      { label: 'Industries', to: '/industries', description: 'Manufacturing, financial, professional services and more' },
    ],
  },
  {
    label: 'Services',
    to: '/services',
    match: ['/services', '/engagements', '/systems'],
    children: [
      { label: 'All services', to: '/services', description: 'Four service lines and how they connect' },
      { label: 'Fractional AI Leadership', to: '/services/fractional-ai-leadership', description: 'Senior AI leadership, without a full-time hire' },
      { label: 'AI FinOps & Governance', to: '/services/ai-finops-governance', description: 'See, control and cut AI spend' },
      { label: 'Agentic AI Engineering', to: '/services/agentic-ai-engineering', description: 'Agents and automation that reach production' },
      { label: 'Posterra Implementation', to: '/services/posterra-implementation', description: 'Posterra deployed, connected and supported' },
      { label: 'Engagements', to: '/engagements', description: 'Ways to start, build and run' },
      { label: 'How we build', to: '/systems', description: 'Our engineering approach' },
    ],
  },
  {
    label: 'Posterra',
    to: '/posterra',
    match: ['/posterra'],
    children: [
      { label: 'Overview', to: '/posterra', description: 'One control plane for your AI ecosystem' },
      { label: 'Capabilities', to: '/posterra/capabilities', description: 'What ships today, and what is planned' },
      { label: 'Architecture and deployment', to: '/posterra/architecture', description: 'Where it sits, what it needs, where it runs' },
      { label: 'Posterra Code', to: '/posterra/code', description: 'Download the coding agent for VS Code' },
      { label: 'Starter kits', to: '/posterra/starter-kits', description: 'Build an agent to download and try, free' },
      { label: 'Implementation and support', to: '/services/posterra-implementation', description: 'Posterra deployed and run with you' },
    ],
  },
  {
    label: 'Free tools',
    to: '/tools',
    match: ['/tools'],
    children: [
      { label: 'All free tools', to: '/tools', description: 'Build it in your browser, then download it' },
      { label: 'Skill builder', to: '/tools/skill-builder', description: 'Skills for Claude, Codex, Copilot, Cursor and Gemini CLI' },
      { label: 'Starter kits', to: '/posterra/starter-kits', description: 'AI agents to download and run in Langflow' },
      { label: 'Posterra Code', to: '/posterra/code', description: 'A coding agent for VS Code, free to download' },
    ],
  },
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
import { getPageMeta } from '../seo';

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
    case '/insights':
      return PAGE_TITLES.insights;
    default:
      // check article
      if (path.startsWith('/insights/')) {
        const slug = path.slice('/insights/'.length);
        const article = getArticle(slug);
        if (article) return `${article.title} | The Bayes Group`;
      }
      // Pages added from Phase 3 on are listed only in seo.ts PAGES.
      return getPageMeta(path).title;
  }
}
