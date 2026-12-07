/**
 * @jest-environment jsdom
 */
// Visuals pass (2026-12-07): header illustrations, industry illustrations and the Engagements timeline.
import * as React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { OFFERINGS, TIMELINE } from '../../src/content/engagements';
import { INDUSTRIES } from '../../src/content/industries';
import { INDUSTRY_ART_IDS } from '../../src/components/Illustrations';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');

function main(p: string) {
  render(React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)));
  return screen.getByRole('main');
}
const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

afterEach(() => cleanup());

describe('header illustrations', () => {
  test.each([
    '/services',
    '/services/fractional-ai-leadership',
    '/services/agentic-ai-engineering',
    '/engagements',
    '/industries',
    '/solutions',
    '/insights',
    '/training',
    '/about',
  ])('%s has one decorative illustration in its header, beside the h1', (p) => {
    const m = main(p);
    const art = m.querySelectorAll('.hero-art');
    expect(art).toHaveLength(1);
    expect(art[0].getAttribute('aria-hidden')).toBe('true');
    expect(art[0].querySelector('svg')?.getAttribute('focusable')).toBe('false');
    expect(art[0].closest('section')!.querySelector('h1')).not.toBeNull();
    expect(norm(art[0].textContent)).toBe('');
  });

  test('every header scene builds in story order: lines that draw have pathLength 1, one amber focal point pops', () => {
    for (const p of ['/services', '/engagements', '/industries', '/solutions', '/insights', '/training', '/about', '/services/fractional-ai-leadership', '/services/agentic-ai-engineering']) {
      const art = main(p).querySelector('.hero-art')!;
      const draws = Array.from(art.querySelectorAll('.ha-draw'));
      expect(draws.length).toBeGreaterThan(0);
      draws.forEach((d) => {
        expect(d.getAttribute('pathLength')).toBe('1');
        expect(d.getAttribute('stroke-dasharray')).toBeNull();
      });
      expect(art.querySelectorAll('.ha-pop').length).toBeGreaterThan(0);
      art.querySelectorAll('[class*="ha-"]').forEach((el) => expect(el.getAttribute('class')).toMatch(/\bd[1-9]\b/));
      cleanup();
    }
  });

  test('the service pages with Posterra screenshots keep them', () => {
    for (const p of ['/services/ai-finops-governance', '/services/posterra-implementation']) {
      const m = main(p);
      expect(m.querySelector('.hero-art')).toBeNull();
      expect(m.querySelector('.service-hero__shot img')).not.toBeNull();
      cleanup();
    }
  });
});

describe('industry illustrations', () => {
  test('every industry has an illustration', () => {
    expect(INDUSTRIES.map((i) => i.id).sort()).toEqual([...INDUSTRY_ART_IDS].sort());
    const m = main('/industries');
    for (const ind of INDUSTRIES) {
      const art = m.querySelector(`#${ind.id} .industry-art`);
      expect(art).not.toBeNull();
      expect(art!.getAttribute('aria-hidden')).toBe('true');
    }
  });
});

describe('Engagements timeline', () => {
  test('every offering has a span that matches its stated duration', () => {
    for (const o of OFFERINGS) {
      const span = TIMELINE.spans[o.id];
      expect(span).toBeDefined();
      if (span.kind === 'monthly') expect(o.duration).toMatch(/^Monthly/);
      if (span.kind === 'scoped') expect(o.duration).toBe('Scoped with you');
      if (span.kind === 'weeks' && span.weeks[1] >= 1) {
        expect(o.duration).toContain(`${span.weeks[0]} to ${span.weeks[1]} weeks`);
      }
    }
  });

  test('sits right after the header and lists every offering with its duration and a link to its card', () => {
    const m = main('/engagements');
    const section = m.querySelector('.timeline-section')!;
    expect(section).not.toBeNull();
    expect(section.previousElementSibling?.querySelector('h1')).not.toBeNull();
    const rows = Array.from(section.querySelectorAll('.timeline__row'));
    expect(rows).toHaveLength(OFFERINGS.length);
    OFFERINGS.forEach((o) => {
      const row = rows.find((r) => r.querySelector(`a[href="#${o.id}"]`));
      expect(row).toBeDefined();
      expect(norm(row!.querySelector('.timeline__dur')!.textContent)).toBe(o.duration);
      expect(row!.querySelector('svg')!.getAttribute('aria-hidden')).toBe('true');
    });
    const ids = Array.from(section.querySelectorAll('[id]')).map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

// Second visuals pass (2026-12-07): research figures, article diagrams, Posterra pillar screenshots.
const fs = require('fs');
const path = require('path');
const { RESEARCH } = require('../../src/content/research');
const { ARTICLES } = require('../../src/content/insights');
const { PILLARS, PILLAR_SHOTS } = require('../../src/content/posterra');
const { ARTICLE_ART_SLUGS, PILLAR_ART_IDS } = require('../../src/components/Illustrations');

describe('research figures', () => {
  test('every finding has a figure, and every number on it is one the finding already states', () => {
    for (const r of RESEARCH) {
      expect(r.figure).toBeDefined();
      const detail = r.detail.toLowerCase();
      if (r.figure.kind === 'bars') {
        const max = r.figure.max ?? 100;
        expect(r.figure.bars.filter((b: any) => b.focus)).toHaveLength(1);
        for (const b of r.figure.bars) {
          expect(b.value).toBeGreaterThan(0);
          expect(b.value).toBeLessThanOrEqual(max);
          // The index base (a year earlier = 1x) is the scale, not a published figure.
          if (!(r.figure.max && b.value === 1)) expect(detail).toContain(b.display.toLowerCase());
          // Bars are on the scale the display says.
          const n = Number(b.display.replace(/[^0-9.]/g, ''));
          expect(n).toBe(b.value);
        }
      }
      if (r.figure.kind === 'dates') for (const d of r.figure.dates) expect(r.detail).toContain(d.label);
      if (r.figure.kind === 'functions') for (const f of [r.figure.across, ...r.figure.steps]) expect(r.detail).toContain(f);
    }
  });

  test('on /insights each card shows its figure under the finding, values as text and bars hidden from screen readers', () => {
    const m = main('/insights');
    for (const r of RESEARCH) {
      const card = m.querySelector(`#${r.id}`)!;
      const fig = card.querySelector('.research-fig')!;
      expect(fig).not.toBeNull();
      expect(fig.previousElementSibling?.tagName).toBe('H3');
      if (r.figure.kind === 'bars') {
        const rows = Array.from(fig.querySelectorAll('.rf-bars__row'));
        expect(rows).toHaveLength(r.figure.bars.length);
        r.figure.bars.forEach((b: any, i: number) => {
          expect(norm(rows[i].querySelector('.rf-bars__label')!.textContent)).toBe(b.label);
          expect(norm(rows[i].querySelector('.rf-bars__value')!.textContent)).toBe(b.display);
          const svg = rows[i].querySelector('svg')!;
          expect(svg.getAttribute('aria-hidden')).toBe('true');
          expect(svg.querySelector('.ha-grow-x')).not.toBeNull();
        });
      }
    }
  });
});

describe('article diagrams', () => {
  test('every article has a diagram, and every diagram has an article', () => {
    expect(ARTICLES.map((x: any) => x.slug).sort()).toEqual([...ARTICLE_ART_SLUGS].sort());
  });

  test.each(ARTICLES.map((x: any) => x.slug))('/insights/%s opens with a decorative, textless diagram that builds once', (slug) => {
    const m = main(`/insights/${slug}`);
    const art = m.querySelectorAll('.article-art');
    expect(art).toHaveLength(1);
    expect(art[0].getAttribute('aria-hidden')).toBe('true');
    expect(norm(art[0].textContent)).toBe('');
    expect(art[0].previousElementSibling?.classList.contains('byline')).toBe(true);
    const draws = Array.from(art[0].querySelectorAll('.ha-draw'));
    expect(draws.length).toBeGreaterThan(0);
    draws.forEach((d) => expect(d.getAttribute('pathLength')).toBe('1'));
    expect(art[0].querySelectorAll('.ha-pop')).toHaveLength(1);
    art[0].querySelectorAll('[class*="ha-"]').forEach((el) => expect(el.getAttribute('class')).toMatch(/\bd[1-9]\b/));
  });
});

describe('Posterra capabilities media', () => {
  test('every pillar has a console screenshot or, where none exists, an illustration', () => {
    const ids = PILLARS.map((p: any) => p.id);
    expect([...Object.keys(PILLAR_SHOTS), ...PILLAR_ART_IDS].sort()).toEqual([...ids].sort());
    const m = main('/posterra/capabilities');
    for (const id of ids) {
      const section = m.querySelector(`#${id}`)!;
      const shot = PILLAR_SHOTS[id];
      if (shot) {
        const img = section.querySelector('.pillar-media img')!;
        expect(img.getAttribute('src')).toBe(shot.src);
        expect(img.getAttribute('width')).toBe('1300');
        expect(img.getAttribute('height')).toBe('813');
        expect(img.getAttribute('loading')).toBe('lazy');
        expect(img.getAttribute('alt')).toBe(shot.alt);
        expect(norm(section.querySelector('.pillar-media figcaption')!.textContent)).toBe(shot.caption);
        expect(fs.existsSync(path.join(__dirname, '../../public', shot.src))).toBe(true);
      } else {
        const art = section.querySelector('.pillar-media .pillar-art')!;
        expect(art.getAttribute('aria-hidden')).toBe('true');
        expect(norm(art.textContent)).toBe('');
      }
    }
  });
});
