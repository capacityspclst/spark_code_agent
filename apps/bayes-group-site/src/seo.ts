export const SITE_URL = 'https://thebayesgroup.com';
export const SITE_NAME = 'The Bayes Group';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

export const PAGES: PageMeta[] = [
  { path: '/', title: 'The Bayes Group | Evidence-driven AI', description: 'Evidence-driven AI consulting, training and custom development, led by a credentialed data scientist.' },
  { path: '/services', title: 'Services | The Bayes Group', description: 'AI enablement, team training and custom AI development that deliver measurable results for your business.' },
  { path: '/systems', title: 'Systems engineering | The Bayes Group', description: 'Agentic and multi-system AI, designed to be observable from day one and built to be sustained by your team.' },
  { path: '/training', title: 'Training | The Bayes Group', description: 'Practical AI courses for executives, managers and technical teams, taught by a working data scientist.' },
  { path: '/engagements', title: 'Engagements | The Bayes Group', description: 'Right-sized AI engagements for small and medium-sized businesses, and a premium tier for enterprise.' },
  { path: '/about', title: 'About | The Bayes Group', description: 'Meet the founder of The Bayes Group and the values that guide our work.' },
  { path: '/contact', title: 'Contact | The Bayes Group', description: 'Book a consultation with The Bayes Group and get a reply within one business day.' },
  { path: '/products', title: 'Products | The Bayes Group', description: 'Posterra by The Bayes Group: the open-source control plane for all AI use. Build AI agents without code, and see, price and govern every AI call, in one Helm chart.' },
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
  const found = PAGES.find((p) => p.path === path);
  return found || NOT_FOUND_PAGE;
}
