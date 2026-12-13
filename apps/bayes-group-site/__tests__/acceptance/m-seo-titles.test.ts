/**
 * @jest-environment jsdom
 */
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import { NAV_LINKS, PAGE_TITLES, getPageTitle } from '../../src/content/site';
import { ARTICLES } from '../../src/content/insights';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');
const { PAGES, NOT_FOUND_PAGE, getPageMeta } = require('../../src/seo');

function renderAt(p: string) {
  return render(
    React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)),
  );
}

const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

afterEach(() => cleanup());

const HOME_D =
  'AI consulting, custom development and AI operations in Milwaukee and across the US: we build AI systems and help you track, govern and cut AI spend.';
const ABOUT_D =
  'The Bayes Group is an AI consultancy based in Milwaukee, Wisconsin: senior-led engagements, the expertise each project needs, and the values that guide our work.';
const CONTACT_D =
  'Book a consultation with The Bayes Group in Milwaukee, Wisconsin, or remotely, and get a reply within one business day.';
const INSIGHTS_D =
  'What independent research says about AI returns, shadow AI, security, regulation and AI spend, plus practical articles on measuring ROI, controlling AI spend and writing an AI policy.';
const PRODUCTS_D =
  'Posterra is one open-source control plane for your AI ecosystem: build agents, connect local and cloud models, and observe, govern and optimize AI in one Helm chart.';
const TRAINING_D =
  'AI training for executives, managers and technical teams, fully customized to your needs and presented by trained, professional educators.';

const TITLES: Array<[string, string]> = [
  ['/', 'Milwaukee AI Consulting & Custom AI Development | The Bayes Group'],
  ['/services', 'AI Consulting Services | The Bayes Group'],
  ['/systems', 'Agentic AI Systems Engineering | The Bayes Group'],
  ['/training', 'AI Training for Executives and Teams | The Bayes Group'],
  ['/engagements', 'AI Consulting Engagements for SMBs and Enterprise | The Bayes Group'],
  ['/about', 'About The Bayes Group | Milwaukee AI Consultancy'],
  ['/contact', 'Contact The Bayes Group | Book an AI Consultation'],
  ['/posterra', 'Posterra: Open-Source AI Control Plane | The Bayes Group'],
  ['/insights', 'AI Insights for Business Leaders | The Bayes Group'],
];

const ARTICLE_TITLES: Array<[string, string]> = (ARTICLES as any[]).map((a) => [
  `/insights/${a.slug}`,
  `${a.title} | The Bayes Group`,
]);

describe('new page titles', () => {
  test.each(TITLES)('getPageMeta(%s).title is %s', (p, t) => {
    expect((getPageMeta(p) as any).title).toBe(t);
  });

  test.each(TITLES)('getPageTitle(%s) is %s', (p, t) => {
    expect(getPageTitle(p)).toBe(t);
  });

  test.each(ARTICLE_TITLES)('article %s title is %s in seo and site', (p, t) => {
    expect((getPageMeta(p) as any).title).toBe(t);
    expect(getPageTitle(p)).toBe(t);
  });

  test('PAGE_TITLES values for known keys', () => {
    expect(PAGE_TITLES.home).toBe('Milwaukee AI Consulting & Custom AI Development | The Bayes Group');
    expect(PAGE_TITLES.services).toBe('AI Consulting Services | The Bayes Group');
    expect((PAGE_TITLES as any).products).toBe('Posterra: Open-Source AI Control Plane | The Bayes Group');
    expect(PAGE_TITLES.training).toBe('AI Training for Executives and Teams | The Bayes Group');
    expect(PAGE_TITLES.about).toBe('About The Bayes Group | Milwaukee AI Consultancy');
    expect(PAGE_TITLES.contact).toBe('Contact The Bayes Group | Book an AI Consultation');
    expect(PAGE_TITLES.notFound).toBe('Page not found | The Bayes Group');
  });

  test('every page in PAGES agrees with getPageTitle', () => {
    const pages: any[] = PAGES as any[];
    expect(pages.length).toBeGreaterThan(0);
    for (const p of pages) {
      expect([p.path, getPageTitle(p.path)]).toEqual([p.path, p.title]);
    }
    for (const p of ['/insights', ...(ARTICLES as any[]).map((a) => `/insights/${a.slug}`)]) {
      expect([p, getPageTitle(p)]).toEqual([p, (getPageMeta(p) as any).title]);
    }
  });

  test('404 title is unchanged', () => {
    expect((NOT_FOUND_PAGE as any).title).toBe('Page not found | The Bayes Group');
    expect(getPageTitle('/does-not-exist')).toBe('Page not found | The Bayes Group');
    expect(getPageTitle('/insights/no-such-article')).toBe('Page not found | The Bayes Group');
  });
});

describe('new page descriptions', () => {
  test.each([
    ['/', HOME_D],
    ['/about', ABOUT_D],
    ['/contact', CONTACT_D],
    ['/insights', INSIGHTS_D],
    ['/posterra', PRODUCTS_D],
    ['/training', TRAINING_D],
  ])('getPageMeta(%s).description', (p, d) => {
    expect((getPageMeta(p) as any).description).toBe(d);
  });

  test.each((ARTICLES as any[]).map((a) => [a.slug, a.description]))(
    'article %s description is the article description',
    (slug, d) => {
      expect((getPageMeta(`/insights/${slug}`) as any).description).toBe(d);
    },
  );
});

describe('NAV_LINKS', () => {
  test('flat list: sections, then their pages', () => {
    expect(NAV_LINKS.map((l: any) => ({ label: l.label, to: l.to }))).toEqual([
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
});

describe('document titles when rendered', () => {
  test.each([...TITLES, ...ARTICLE_TITLES])('%s sets document.title to %s', (p, t) => {
    document.title = '';
    renderAt(p);
    expect(document.title).toBe(t);
  });

  test('unknown article slug shows the not-found page', () => {
    document.title = '';
    renderAt('/insights/no-such-article');
    const main = screen.getByRole('main');
    expect(norm(within(main).getByRole('heading', { level: 1 }).textContent)).toBe('Page not found');
    expect(document.title).toBe('Page not found | The Bayes Group');
    const home = Array.from(main.querySelectorAll('a')).filter((a) => a.getAttribute('href') === '/');
    expect(home.length).toBeGreaterThan(0);
  });
});
