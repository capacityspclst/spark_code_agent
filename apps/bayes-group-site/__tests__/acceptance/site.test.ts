import {
  SITE_NAME,
  TAGLINE,
  FOOTER_LINE,
  COPYRIGHT,
  CONTACT_EMAIL,
  NAV_LINKS,
  CTA,
  PAGE_TITLES,
  getPageTitle,
} from '../../src/content/site';

describe('site constants', () => {
  test('brand strings', () => {
    expect(SITE_NAME).toBe('The Bayes Group');
    expect(TAGLINE).toBe('Evidence-driven AI, built for your business.');
    expect(FOOTER_LINE).toBe('Fractional AI leadership, AI FinOps and governance, agentic AI engineering and training.');
    expect(COPYRIGHT).toBe('\u00a9 2026 The Bayes Group LLC');
    expect(CONTACT_EMAIL).toBe('info@thebayesgroup.com');
  });

  test('nav links in order', () => {
    expect(NAV_LINKS.map((l) => ({ label: l.label, to: l.to }))).toEqual([
      { label: 'Solutions', to: '/solutions' },
      { label: 'Industries', to: '/industries' },
      { label: 'Services', to: '/services' },
      { label: 'Fractional AI Leadership', to: '/services/fractional-ai-leadership' },
      { label: 'AI FinOps & Governance', to: '/services/ai-finops-governance' },
      { label: 'Agentic AI Engineering', to: '/services/agentic-ai-engineering' },
      { label: 'Posterra Implementation', to: '/services/posterra-implementation' },
      { label: 'Engagements', to: '/engagements' },
      { label: 'How we build', to: '/systems' },
      { label: 'Posterra', to: '/posterra' },
      { label: 'Capabilities', to: '/posterra/capabilities' },
      { label: 'Architecture and deployment', to: '/posterra/architecture' },
      { label: 'Posterra Code', to: '/posterra/code' },
      { label: 'Starter kits', to: '/posterra/starter-kits' },
      { label: 'Implementation and support', to: '/services/posterra-implementation' },
      { label: 'Free tools', to: '/tools' },
      { label: 'Skill builder', to: '/tools/skill-builder' },
      { label: 'Starter kits', to: '/posterra/starter-kits' },
      { label: 'Posterra Code', to: '/posterra/code' },
      { label: 'Training', to: '/training' },
      { label: 'Insights', to: '/insights' },
      { label: 'About', to: '/about' },
    ]);
  });

  test('header CTA', () => {
    expect(CTA.label).toBe('Book a consultation');
    expect(CTA.to).toBe('/contact');
  });
});

const HOME = 'Milwaukee AI Consulting & Custom AI Development | The Bayes Group';
const SERVICES = 'AI Consulting Services | The Bayes Group';
const PRODUCTS = 'Posterra: Open-Source AI Control Plane | The Bayes Group';
const SYSTEMS = 'Agentic AI Systems Engineering | The Bayes Group';
const TRAINING = 'AI Training for Executives and Teams | The Bayes Group';
const ENGAGEMENTS = 'AI Consulting Engagements for SMBs and Enterprise | The Bayes Group';
const ABOUT = 'About The Bayes Group | Milwaukee AI Consultancy';
const CONTACT = 'Contact The Bayes Group | Book an AI Consultation';
const INSIGHTS = 'AI Insights for Business Leaders | The Bayes Group';
const NOT_FOUND = 'Page not found | The Bayes Group';

describe('page titles', () => {
  test('PAGE_TITLES values', () => {
    expect(PAGE_TITLES.home).toBe(HOME);
    expect(PAGE_TITLES.services).toBe(SERVICES);
    expect((PAGE_TITLES as any).products).toBe(PRODUCTS);
    expect((PAGE_TITLES as any).systems).toBe(SYSTEMS);
    expect(PAGE_TITLES.training).toBe(TRAINING);
    expect((PAGE_TITLES as any).engagements).toBe(ENGAGEMENTS);
    expect(PAGE_TITLES.about).toBe(ABOUT);
    expect(PAGE_TITLES.contact).toBe(CONTACT);
    expect((PAGE_TITLES as any).insights).toBe(INSIGHTS);
    expect(PAGE_TITLES.notFound).toBe(NOT_FOUND);
  });

  test.each([
    ['/', HOME],
    ['/services', SERVICES],
    ['/services/', SERVICES],
    ['/services#training', SERVICES],
    ['/services#ai-operations', SERVICES],
    ['/posterra', PRODUCTS],
    ['/posterra#posterra', PRODUCTS],
    ['/systems', SYSTEMS],
    ['/systems#agentic', SYSTEMS],
    ['/training?x=1', TRAINING],
    ['/engagements', ENGAGEMENTS],
    ['/engagements#enterprise', ENGAGEMENTS],
    ['/about', ABOUT],
    ['/contact', CONTACT],
    ['/insights', INSIGHTS],
    ['/does-not-exist', NOT_FOUND],
    ['/services/extra', NOT_FOUND],
    ['/posterra/extra', NOT_FOUND],
  ])('getPageTitle(%s) -> %s', (pathname, expected) => {
    expect(getPageTitle(pathname)).toBe(expected);
  });
});
