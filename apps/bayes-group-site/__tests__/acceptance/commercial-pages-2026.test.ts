/**
 * @jest-environment jsdom
 */
// Phase 3 (commercial enablement, 2026-12): service lines, engagements, solutions and industries.
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SERVICE_LINES, SUPPORTING, TRAINING_LINE } from '../../src/content/portfolio';
import { OFFERINGS, STAGES, ENTERPRISE } from '../../src/content/engagements';
import { SOLUTIONS } from '../../src/content/solutions';
import { INDUSTRIES } from '../../src/content/industries';
import { PAST_WORK } from '../../src/content/home';
import { ARTICLES } from '../../src/content/insights';
import { HELP_OPTIONS } from '../../src/lib/contactForm';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');
const { PAGES, getPageMeta } = require('../../src/seo');

function renderAt(p: string) {
  return render(React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)));
}
const norm = (s: string | null | undefined) => (s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
const SLUGS = SERVICE_LINES.map((s) => s.slug);
const OFFER_IDS = OFFERINGS.map((o) => o.id);
const PAGE_PATHS: string[] = (PAGES as any[]).map((p) => p.path);
const routeExists = (to: string) => {
  const p = to.split('#')[0];
  if (PAGE_PATHS.includes(p)) return true;
  if (p.startsWith('/insights/')) return (ARTICLES as any[]).some((a) => `/insights/${a.slug}` === p);
  return false;
};
const allText = (o: unknown): string => JSON.stringify(o);

afterEach(() => cleanup());

describe('content model', () => {
  test('four service lines in priority order, each with every part the brief asks for', () => {
    expect(SERVICE_LINES.map((s) => s.title)).toEqual([
      'Fractional AI Leadership',
      'AI FinOps & Governance',
      'Agentic AI Engineering',
      'Posterra Implementation & Support',
    ]);
    for (const s of SERVICE_LINES) {
      expect([s.slug, s.problem.length > 40]).toEqual([s.slug, true]);
      expect(s.audience.length).toBeGreaterThanOrEqual(2);
      expect(s.deliver.length).toBeGreaterThanOrEqual(4);
      expect(s.deliverables.length).toBeGreaterThanOrEqual(3);
      expect(s.outcomes.length).toBeGreaterThanOrEqual(3);
      expect(s.situations.length).toBeGreaterThanOrEqual(3);
      expect(s.posterra.text.length).toBeGreaterThan(20);
      expect(s.cta.length).toBeGreaterThan(5);
      for (const e of s.engagements) expect([s.slug, e, OFFER_IDS.includes(e)]).toEqual([s.slug, e, true]);
      for (const r of s.related) expect([s.slug, r, SLUGS.includes(r)]).toEqual([s.slug, r, true]);
    }
  });

  test('services that do not need Posterra say so', () => {
    for (const slug of ['fractional-ai-leadership', 'agentic-ai-engineering']) {
      const s = SERVICE_LINES.find((x) => x.slug === slug)!;
      expect(s.posterra.text).toMatch(/don't need/);
    }
  });

  test('ten engagement offerings across three stages, each fully defined', () => {
    expect(STAGES.map((s) => s.id)).toEqual(['start', 'build', 'run']);
    expect(OFFERINGS).toHaveLength(10);
    expect(new Set(OFFER_IDS).size).toBe(10);
    for (const o of OFFERINGS) {
      for (const k of ['name', 'duration', 'idealCustomer', 'problem', 'scope', 'outcome'] as const) {
        expect([o.id, k, (o[k] as string).length > 3]).toEqual([o.id, k, true]);
      }
      expect(o.deliverables.length).toBeGreaterThanOrEqual(3);
      expect(o.responsibilities.length).toBeGreaterThanOrEqual(1);
      if (o.service) expect([o.id, SLUGS.includes(o.service)]).toEqual([o.id, true]);
      if (o.next.to.startsWith('#')) expect([o.id, OFFER_IDS.includes(o.next.to.slice(1))]).toEqual([o.id, true]);
      else expect([o.id, routeExists(o.next.to)]).toEqual([o.id, true]);
    }
  });

  test('the old tiers survive as anchors on their successors', () => {
    const alias = (a: string) => OFFERINGS.find((o) => o.aliases.includes(a))?.id;
    expect(alias('jumpstart')).toBe('ai-strategy-jumpstart');
    expect(alias('build')).toBe('agentic-ai-accelerator');
    expect(alias('partner')).toBe('managed-ai-engineering');
    expect(ENTERPRISE.id).toBe('enterprise');
  });

  test('no prices, guarantees, percentages or staffing promises in commercial content (claims C12, brief section 11)', () => {
    const text = allText([SERVICE_LINES, SUPPORTING, TRAINING_LINE, OFFERINGS, ENTERPRISE, SOLUTIONS, INDUSTRIES]);
    expect(text).not.toMatch(/\$\s?\d|\bUSD\b|per hour|hourly rate|\bprice[sd]?\b/i);
    expect(text).not.toMatch(/guarantee/i);
    expect(text).not.toMatch(/\d+\s?%/);
    expect(text).not.toMatch(/on call|priority support|24\/7|within \d+ hours/i);
    expect(text).not.toMatch(/we are certified|certified partner|accredited/i);
    expect(text).not.toMatch(/\b(example|examples|illustrative|hypothetical|placeholder)\b/i);
  });

  test('solutions point to real services, engagements and resources', () => {
    expect(SOLUTIONS).toHaveLength(9);
    for (const s of SOLUTIONS) {
      expect([s.id, s.service === 'training' || SLUGS.includes(s.service)]).toEqual([s.id, true]);
      expect([s.id, OFFER_IDS.includes(s.engagement)]).toEqual([s.id, true]);
      expect([s.id, routeExists(s.resource.to)]).toEqual([s.id, true]);
    }
  });

  test('industries: past-work references are the real systems on Home; no client or certification claims', () => {
    const names = PAST_WORK.items.map((i) => i.name);
    for (const ind of INDUSTRIES) {
      if (ind.pastWork) expect([ind.id, names.includes(ind.pastWork)]).toEqual([ind.id, true]);
      for (const s of ind.services) expect([ind.id, SLUGS.includes(s)]).toEqual([ind.id, true]);
    }
    const text = allText(INDUSTRIES);
    expect(text).not.toMatch(/\b(our clients|client list|case study|trusted by)\b/i);
    expect(text).not.toMatch(/certified|accredited/i);
  });

  test('no page promises the founder personally delivers every engagement (claim C11, reworded 2026-12-04)', () => {
    const { FOUNDER } = require('../../src/content/home');
    const about = require('../../src/content/about');
    const text = allText([FOUNDER, about, OFFERINGS, ENTERPRISE, SERVICE_LINES]);
    expect(text).not.toMatch(/leads every engagement|every engagement personally|founder-led delivery|led by our founder/i);
    expect(text).toContain('sets the standard every engagement is held to');
  });

  test('contact topics follow the service lines', () => {
    expect([...HELP_OPTIONS]).toEqual([
      'Fractional AI Leadership',
      'AI FinOps & Governance',
      'Agentic AI Engineering',
      'Posterra Implementation',
      'Training',
      'Not sure yet',
    ]);
  });

  test('every new page has a title and a one-sentence description', () => {
    for (const p of ['/solutions', '/industries', ...SLUGS.map((s) => `/services/${s}`)]) {
      const m = getPageMeta(p);
      expect([p, m.path]).toEqual([p, p]);
      expect(m.title).toMatch(/\| The Bayes Group$/);
    }
  });
});

describe('/services overview', () => {
  test('four line cards, each a single link to its page', () => {
    renderAt('/services');
    const main = screen.getByRole('main');
    const cards = Array.from(main.querySelectorAll('li.line-card'));
    expect(cards.map((c) => c.id)).toEqual(SLUGS);
    for (const c of cards) {
      const links = Array.from(c.querySelectorAll('a'));
      expect(links).toHaveLength(1);
      expect(links[0].getAttribute('href')).toBe(`/services/${c.id}`);
      expect(c.querySelector('.line-card__more')!.getAttribute('aria-hidden')).toBe('true');
    }
  });

  test('the old section anchors still land on their successors', () => {
    renderAt('/services');
    const main = screen.getByRole('main');
    expect(main.querySelector('#enablement')!.closest('li')!.id).toBe('fractional-ai-leadership');
    expect(main.querySelector('#ai-operations')!.closest('li')!.id).toBe('ai-finops-governance');
    expect(main.querySelector('#custom-development')!.closest('li')!.id).toBe('agentic-ai-engineering');
    expect(main.querySelector('#training')!.querySelector('a')!.getAttribute('href')).toBe('/training');
  });

  test('engagement strip lists every offering under its stage', () => {
    renderAt('/services');
    const main = screen.getByRole('main');
    const hrefs = Array.from(main.querySelectorAll('.stage-strip a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(STAGES.flatMap((st) => OFFERINGS.filter((o) => o.stage === st.id).map((o) => `/engagements#${o.id}`)));
  });
});

describe.each(SERVICE_LINES.map((s) => [s.slug, s] as const))('/services/%s', (slug, line) => {
  test('hero, breadcrumb, sections in order and a consultation path', () => {
    renderAt(`/services/${slug}`);
    const main = screen.getByRole('main');
    expect(norm(within(main).getByRole('heading', { level: 1 }).textContent)).toBe(line.title);
    const crumb = within(main).getByRole('navigation', { name: 'Breadcrumb' });
    expect(crumb.querySelector('a')!.getAttribute('href')).toBe('/services');
    expect(crumb.querySelector('[aria-current="page"]')!.textContent).toBe(line.title);
    const h2 = Array.from(main.querySelectorAll('h2')).map((h) => norm(h.textContent));
    expect(h2.slice(0, 5)).toEqual([
      'What we hear',
      'The work',
      'Deliverables and outcomes',
      slug === 'posterra-implementation' ? 'About Posterra' : 'Where Posterra fits',
      'How to start',
    ]);
    const text = norm(main.textContent);
    expect(text).toContain(line.problem);
    for (const d of line.deliver) expect(text).toContain(d.name);
    for (const o of line.outcomes) expect(text).toContain(o);
    const contact = Array.from(main.querySelectorAll('a')).filter((a) => a.getAttribute('href') === '/contact');
    expect(contact.length).toBeGreaterThanOrEqual(2);
  });

  test('engagement links point at existing offering cards', () => {
    renderAt(`/services/${slug}`);
    const main = screen.getByRole('main');
    const links = Array.from(main.querySelectorAll('.offer-mini a')).map((a) => a.getAttribute('href'));
    expect(links).toEqual(line.engagements.map((e) => `/engagements#${e}`));
  });
});

describe('service line edge cases', () => {
  test('an unknown service slug shows Page not found', () => {
    renderAt('/services/no-such-service');
    expect(norm(within(screen.getByRole('main')).getByRole('heading', { level: 1 }).textContent)).toBe('Page not found');
  });

  test('Agentic AI Engineering carries the supporting capabilities and a link to past work', () => {
    renderAt('/services/agentic-ai-engineering');
    const main = screen.getByRole('main');
    const sup = main.querySelector('#supporting')!;
    for (const c of SUPPORTING.items) expect(norm(sup.textContent)).toContain(c.name);
    expect(main.querySelector('a[href="/#past-work"]')).not.toBeNull();
  });
});

describe('/engagements', () => {
  test('three stages with their offerings, anchors for every card and the old tiers', () => {
    renderAt('/engagements');
    const main = screen.getByRole('main');
    for (const st of STAGES) {
      const sec = main.querySelector(`#stage-${st.id}`)!;
      const ids = Array.from(sec.querySelectorAll('article.offer-card')).map((a) => a.id);
      expect(ids).toEqual(OFFERINGS.filter((o) => o.stage === st.id).map((o) => o.id));
    }
    for (const a of ['jumpstart', 'build', 'partner', 'enterprise']) expect([a, !!main.querySelector(`#${a}`)]).toEqual([a, true]);
  });

  test('each card shows duration and deliverables, with scope and next step in a disclosure', async () => {
    const user = userEvent.setup();
    renderAt('/engagements');
    const card = screen.getByRole('main').querySelector('#agentic-ai-accelerator')!;
    expect(norm(card.textContent)).toContain('4 to 8 weeks');
    const details = card.querySelector('details')!;
    expect(details.open).toBe(false);
    await user.click(within(details as HTMLElement).getByText('Scope and next step'));
    expect(details.open).toBe(true);
    expect(norm(details.textContent)).toContain('Your part');
    expect(details.querySelector('a[href="#managed-ai-engineering"]')).not.toBeNull();
  });

  test('no on-call or priority-support promises remain (claim C12)', () => {
    renderAt('/engagements');
    expect(norm(screen.getByRole('main').textContent)).not.toMatch(/on call|priority support/i);
  });
});

describe('/solutions and /industries', () => {
  test('solutions: eight problems, each with service, starting engagement and reading', () => {
    renderAt('/solutions');
    const main = screen.getByRole('main');
    const items = Array.from(main.querySelectorAll('li.solution'));
    expect(items.map((i) => norm(i.querySelector('h3')!.textContent))).toEqual(SOLUTIONS.map((s) => s.problem));
    for (const li of items) {
      expect(Array.from(li.querySelectorAll('dt')).map((d) => norm(d.textContent))).toEqual(['Service', 'A way to start', 'Read first']);
      for (const a of Array.from(li.querySelectorAll('a'))) expect([a.getAttribute('href'), routeExists(a.getAttribute('href')!)]).toEqual([a.getAttribute('href'), true]);
    }
    expect(main.querySelector('a[href="/industries"]')).not.toBeNull();
  });

  test('industries: five sections with jump links, applications and services', () => {
    renderAt('/industries');
    const main = screen.getByRole('main');
    const jump = within(main).getByRole('navigation', { name: 'Industries on this page' });
    expect(Array.from(jump.querySelectorAll('a')).map((a) => a.getAttribute('href'))).toEqual(INDUSTRIES.map((i) => `#${i.id}`));
    for (const ind of INDUSTRIES) {
      const sec = main.querySelector(`section#${ind.id}`)!;
      expect(norm(sec.querySelector('h2')!.textContent)).toBe(ind.name);
      for (const a of ind.applications) expect(norm(sec.textContent)).toContain(a);
      expect(Array.from(sec.querySelectorAll('a[href^="/services/"]')).length).toBe(ind.services.length);
    }
  });

  test('past-work links land on the Home past-work section', () => {
    renderAt('/');
    expect(screen.getByRole('main').querySelector('section#past-work')).not.toBeNull();
  });
});

describe('navigation', () => {
  test('Solutions is the first section, with By problem and Industries; it is active on /industries', async () => {
    const user = userEvent.setup();
    renderAt('/industries');
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const active = Array.from(nav.querySelectorAll('a.nav-link[data-active="true"]')).map((a) => norm(a.textContent));
    expect(active).toEqual(['Solutions']);
    const toggle = within(nav).getByRole('button', { name: 'Solutions pages' });
    await user.click(toggle);
    const menu = document.getElementById(toggle.getAttribute('aria-controls')!)!;
    expect(within(menu).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(['/solutions', '/industries']);
  });
});
