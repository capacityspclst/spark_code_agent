/**
 * @jest-environment jsdom
 */
// Phase 5: research findings at the top of /insights (founder 2026-12-07: research first, articles after),
// /insights/research redirecting there, and the one-line citations.
// Findings R1-R10 of docs/research-shortlist.md, approved by the founder 2026-12-07; Gartner (R11-R13) dropped.
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import { RESEARCH, RESEARCH_THEMES, RESEARCH_REVIEWED, CITATIONS, getResearch } from '../../src/content/research';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');
const { PAGES, buildSitemapXml } = require('../../src/seo');

const norm = (s: string | null | undefined) => (s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
function renderAt(p: string) {
  return render(React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)));
}
afterEach(cleanup);

// The approved findings and the exact figures read at the source on 2026-12-07.
const APPROVED: Record<string, { source: string; figures: string[]; host: string }> = {
  r1: { source: 'MIT NANDA', figures: ['95% of organizations getting zero return', '$30–40 billion', 'more than 300 public AI initiatives', '52 organizations', '153 senior leaders'], host: 'mlq.ai' },
  r2: { source: 'MIT NANDA', figures: ['only 5% of custom enterprise AI tools reached production'], host: 'mlq.ai' },
  r3: { source: 'MIT NANDA', figures: ['only 40% of companies', 'over 90% of the companies surveyed'], host: 'mlq.ai' },
  r4: { source: 'Microsoft', figures: ['31,000 knowledge workers in 31 markets', '78% of AI users'], host: 'www.microsoft.com' },
  r5: { source: 'Microsoft', figures: ['20,000 AI users in 10 countries', '15x year over year'], host: 'www.microsoft.com' },
  r6: { source: 'IBM and Ponemon Institute', figures: ['602 organizations', 'more than 20% of organizations', '92%', 'USD 4.99 million'], host: 'www.ibm.com' },
  r7: { source: 'FinOps Foundation', figures: ['1,192 respondents', '98% of respondents managing AI spend', 'up from 63% in 2025 and 31% in 2024'], host: 'data.finops.org' },
  r8: { source: 'Stanford HAI', figures: ['88% of surveyed organizations', 'up from 55% in 2023', '70% of organizations', 'single digits'], host: 'hai.stanford.edu' },
  r9: { source: 'European Commission', figures: ['2 February 2025', '2 August 2025', '27 July 2026', '2 December 2027', '2 August 2028'], host: 'digital-strategy.ec.europa.eu' },
  r10: { source: 'NIST', figures: ['26 January 2023', 'voluntary use', 'Govern, Map, Measure and Manage', '26 July 2024'], host: 'www.nist.gov' },
};

describe('research content', () => {
  test('exactly the approved findings R1-R10, each once', () => {
    expect(RESEARCH.map((r) => r.id).sort()).toEqual(Object.keys(APPROVED).sort());
  });

  test.each(Object.keys(APPROVED))('%s keeps its source, figures and primary link', (id) => {
    const r = getResearch(id);
    const a = APPROVED[id];
    expect(r.source).toBe(a.source);
    for (const f of a.figures) expect(r.detail).toContain(f);
    const u = new URL(r.href);
    expect(u.protocol).toBe('https:');
    expect(u.host).toBe(a.host);
  });

  test('no dropped or unverified sources, no vague attributions', () => {
    const all = JSON.stringify(RESEARCH_THEMES) + JSON.stringify(CITATIONS);
    expect(all).not.toMatch(/gartner|mckinsey/i);
    expect(all).not.toMatch(/studies show|research shows|experts agree/i);
    expect(all).not.toMatch(/\b(examples?|illustrative)\b/i);
    expect(all).not.toMatch(/43%|\$670/); // shadow-AI breach figures not in IBM's own report
  });

  test('four themes in order, and a review date', () => {
    expect(RESEARCH_THEMES.map((t) => t.title)).toEqual([
      'AI value and getting to production',
      'Shadow AI and agents',
      'Security and regulation',
      'The cost of AI',
    ]);
    expect(RESEARCH_REVIEWED.iso).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test('every citation points at an approved finding and repeats its figure', () => {
    const want: Record<string, [string, string]> = {
      'fractional-ai-leadership': ['r1', '95%'],
      'agentic-ai-engineering': ['r2', '5%'],
      'ai-finops-governance': ['r7', '98%'],
      posterra: ['r3', 'Over 90%'],
    };
    expect(Object.keys(CITATIONS).sort()).toEqual(Object.keys(want).sort());
    for (const [page, [id, stat]] of Object.entries(want)) {
      expect(CITATIONS[page].id).toBe(id);
      expect(CITATIONS[page].stat).toBe(stat);
    }
  });
});

describe('research on /insights', () => {
  test('no separate research page: /insights/research is a redirect, not a sitemap entry', () => {
    expect((PAGES as any[]).map((p) => p.path)).not.toContain('/insights/research');
    expect(buildSitemapXml()).not.toContain('/insights/research');
    const redirects = require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'public', '_redirects'), 'utf8');
    expect(redirects).toMatch(/^\/insights\/research \/insights 301$/m);
    expect(redirects).toMatch(/^\/insights\/research\/ \/insights 301$/m);
  });

  test('the app sends /insights/research to /insights', () => {
    renderAt('/insights/research');
    expect(within(screen.getByRole('main')).getByRole('heading', { level: 1, name: 'Insights' })).toBeTruthy();
  });

  test('research comes first, then the articles', () => {
    renderAt('/insights');
    const main = screen.getByRole('main');
    const h2s = Array.from(main.querySelectorAll('h2')).map((h) => norm(h.textContent));
    const firstTheme = h2s.indexOf(RESEARCH_THEMES[0].title);
    const articles = h2s.indexOf('Our articles');
    expect(firstTheme).toBeGreaterThanOrEqual(0);
    expect(articles).toBeGreaterThan(h2s.indexOf(RESEARCH_THEMES[RESEARCH_THEMES.length - 1].title));
    expect(RESEARCH_THEMES.map((t) => h2s.indexOf(t.title))).toEqual([...RESEARCH_THEMES.keys()].map((k) => firstTheme + k));
    const jump = within(main).getByRole('navigation', { name: 'Sections on this page' });
    expect(Array.from(jump.querySelectorAll('a')).map((a) => a.getAttribute('href'))).toEqual([
      ...RESEARCH_THEMES.map((t) => `#${t.id}`),
      '#articles',
    ]);
    expect(norm(main.textContent)).toContain("The publishers don't endorse The Bayes Group.");
  });

  test('renders every finding with its source link, why it matters and the related page', () => {
    renderAt('/insights');
    const main = screen.getByRole('main');
    for (const r of RESEARCH) {
      const card = main.querySelector(`#${r.id}`) as HTMLElement;
      expect(card).toBeTruthy();
      const text = norm(card.textContent);
      expect(text).toContain(r.finding);
      expect(text).toContain(norm(r.detail));
      expect(text).toContain('Why it matters');
      const ext = Array.from(card.querySelectorAll('a')).find((a) => a.getAttribute('href') === r.href)!;
      expect(ext).toBeTruthy();
      expect(ext.getAttribute('target')).toBe('_blank');
      expect(ext.getAttribute('rel')).toBe('noopener noreferrer');
      expect(Array.from(card.querySelectorAll('a')).some((a) => a.getAttribute('href') === r.related.to)).toBe(true);
    }
  });
});

describe('citations next to the pitch', () => {
  test.each([
    ['/services/fractional-ai-leadership', 'fractional-ai-leadership'],
    ['/services/agentic-ai-engineering', 'agentic-ai-engineering'],
    ['/services/ai-finops-governance', 'ai-finops-governance'],
    ['/posterra', 'posterra'],
  ])('%s shows its finding, source and research link', (route, key) => {
    renderAt(route);
    const aside = within(screen.getByRole('main')).getByRole('complementary', { name: 'Research' });
    const c = CITATIONS[key];
    const r = getResearch(c.id);
    const text = norm(aside.textContent);
    expect(text).toContain(c.stat);
    expect(text).toContain(norm(c.text));
    const hrefs = Array.from(aside.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain(r.href);
    expect(hrefs).toContain(`/insights#${r.id}`);
  });

  test('Posterra Implementation & Support has no citation', () => {
    renderAt('/services/posterra-implementation');
    expect(within(screen.getByRole('main')).queryByRole('complementary', { name: 'Research' })).toBeNull();
  });
});
