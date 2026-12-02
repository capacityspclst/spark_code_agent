export const SITE_URL = 'https://thebayesgroup.com';
export const SITE_NAME = 'The Bayes Group';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

import { getArticle } from './content/insights';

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
