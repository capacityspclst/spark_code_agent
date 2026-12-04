/**
 * @jest-environment jsdom
 */
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import { POSTERRA, CAPABILITIES } from '../../src/content/home';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');
const ServicesPageModule = require('../../src/pages/ServicesPage');

function renderAt(p: string) {
  return render(
    React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)),
  );
}

const norm = (s: string | null | undefined) =>
  (s || '').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();
const follows = (a: Node, b: Node) =>
  (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;

afterEach(() => cleanup());

const LEAD = 'Four ways we help, from first strategy and custom systems to running all the AI you already use.';
const PILLAR_D =
  'See, control and cut what you spend on AI: one inventory of every tool and agent, one monthly bill charged to teams, and policies that keep customer data out of prompts. Set up once, or run by us every month.';
const TILE_SHOT = '/images/posterra-savings-2026-12.png';
const SHOT = '/images/posterra-ai-ledger-2026-12.png';
const LEDGER_ALT = 'Posterra AI ledger: every AI cost charged to a cost center';
const GALLERY = [
  {
    src: '/images/posterra-policies-2026-12.png',
    alt: 'Posterra policies: rules checked before every model call and connector action',
    caption: 'Policies: block, redact or log, and replay each policy on past calls first.',
  },
  {
    src: '/images/posterra-savings-2026-12.png',
    alt: 'Posterra savings: shadow tests of cheaper models on real calls',
    caption: 'Savings: shadow-test a cheaper or local model on real calls before switching.',
  },
];
const OPS_ITEM_DESCRIPTIONS = [
  'We find every AI tool, agent and API key in use, sanctioned or not, and give each one an owner.',
  'One monthly report of every AI cost, from seats and add-ons to API calls and GPUs, charged to the teams that use them.',
  'Rules that block or redact customer data before a model ever sees the prompt.',
  'We shadow-test cheaper or local models on real calls and switch only when the answers hold up.',
  'Evidence for the EU AI Act, ISO/IEC 42001 and the NIST AI RMF, drawn from what actually ran.',
  'A one-time setup that hands the dashboards and runbooks to your team, or a monthly managed service with a spend review each month.',
];
const OPS_ICON_NAMES = ['eye', 'chart', 'shield', 'gauge', 'doc', 'refresh'];

function ancestorWhere(start: Element, scope: Element, pred: (el: Element) => boolean): Element {
  let el: Element | null = start;
  while (el) {
    if (pred(el)) return el;
    if (el === scope) break;
    el = el.parentElement;
  }
  throw new Error('No ancestor matched');
}
function deepest(scope: Element, str: string): Element {
  const target = norm(str);
  const all = [scope, ...Array.from(scope.querySelectorAll('*'))].filter((e) => norm(e.textContent).includes(target));
  const leaf = all.filter((e) => !Array.from(e.children).some((c) => norm(c.textContent).includes(target)));
  if (!leaf.length) throw new Error(`Text not found: ${str}`);
  return leaf[0];
}
function pillarCard(main: HTMLElement, title: string, description: string): Element {
  for (const c of within(main).getAllByText(title)) {
    if (c.closest('a')) continue; // outcome links name their service too
    try {
      const card = ancestorWhere(c, main, (el) => norm(el.textContent).includes(norm(description)));
      if (card !== main) return card;
    } catch (e) {
      /* next */
    }
  }
  throw new Error(`No pillar card for ${title}`);
}

describe('Services page lead and icons', () => {
  test('the lead paragraph right after the h1 is exactly the new text', () => {
    renderAt('/services');
    const main = screen.getByRole('main');
    const h1 = within(main).getByRole('heading', { level: 1 });
    const first = main.querySelector('#enablement')!;
    expect(first).not.toBeNull();
    const ps = Array.from(main.querySelectorAll('p')).filter((p) => follows(h1, p) && follows(p, first));
    if (!ps.length) throw new Error('No lead paragraph between the h1 and the first section');
    expect(norm(ps[0].textContent)).toBe(LEAD);
  });

  test("ITEM_ICONS['ai-operations'] is the exact icon list in order", () => {
    void ServicesPageModule;
    renderAt('/services');
    const section = screen.getByRole('main').querySelector('#ai-operations');
    if (!section) throw new Error('No #ai-operations section on /services');
    const icons: SVGElement[] = OPS_ITEM_DESCRIPTIONS.map((d) => {
      const desc = deepest(section, d);
      const others = OPS_ITEM_DESCRIPTIONS.filter((o) => o !== d).map(norm);
      const item = ancestorWhere(
        desc,
        section,
        (el) => !!el.querySelector('svg') && !others.some((o) => norm(el.textContent).includes(o)),
      );
      expect(item).not.toBe(section);
      const svg = Array.from(item.querySelectorAll('svg')).find((s) => !s.closest('a')) || item.querySelector('svg');
      if (!svg) throw new Error(`No icon for item "${d}"`);
      return svg as SVGElement;
    });
    const markup = icons.map((s) => s.innerHTML.replace(/\s+/g, ' ').trim());
    // Six different icons, one per item.
    expect(new Set(markup).size).toBe(6);

    // If the page names its icons, they must be the exact list in order.
    const named = icons.map((s) => {
      const holder = s.closest('[data-icon]');
      return holder ? holder.getAttribute('data-icon') : s.getAttribute('data-icon');
    });
    if (named.every((n) => n)) expect(named).toEqual(OPS_ICON_NAMES);

    // The fourth item's icon is the gauge, the same line icon the Home AI Operations pillar uses.
    const gaugeInner = markup[3];
    cleanup();
    renderAt('/');
    const main = screen.getByRole('main');
    const card = pillarCard(main, 'AI Operations', PILLAR_D);
    const pillarIcon = Array.from(card.querySelectorAll('svg')).find((s) => !s.closest('a'));
    if (!pillarIcon) throw new Error('Fourth pillar card has no icon');
    expect(pillarIcon.innerHTML.replace(/\s+/g, ' ').trim()).toBe(gaugeInner);
  });
});

describe('Home AI Operations tile', () => {
  test('the AI Operations pillar icon is the gauge line icon (same as the Cost reduction item icon)', () => {
    renderAt('/services');
    const section = screen.getByRole('main').querySelector('#ai-operations')!;
    expect(section).not.toBeNull();
    const desc = deepest(section, 'We shadow-test cheaper or local models on real calls and switch only when the answers hold up.');
    const item = ancestorWhere(desc, section, (el) => !!el.querySelector('svg'));
    expect(item).not.toBe(section);
    const gaugeInner = item.querySelector('svg')!.innerHTML.replace(/\s+/g, ' ').trim();
    cleanup();

    renderAt('/');
    const main = screen.getByRole('main');
    const card = pillarCard(main, 'AI Operations', PILLAR_D);
    const icon = Array.from(card.querySelectorAll('svg')).find((s) => !s.closest('a'));
    if (!icon) throw new Error('Fourth pillar card has no icon');
    expect(icon.innerHTML.replace(/\s+/g, ' ').trim()).toBe(gaugeInner);
  });

  test('the tile screenshot is 1300 x 813 and differs from the Posterra showcase shot', () => {
    expect(CAPABILITIES.items[0].title).toBe('AI Operations');
    expect(CAPABILITIES.items[0].text).toBe(PILLAR_D);
    renderAt('/');
    const main = screen.getByRole('main');
    const card = pillarCard(main, 'AI Operations', PILLAR_D).closest('article')!;
    expect(card).not.toBeNull();
    expect(card.querySelector(`img[src="${SHOT}"]`)).toBeNull();
    const img = card.querySelector(`img[src="${TILE_SHOT}"]`);
    if (!img) throw new Error(`AI Operations tile has no <img src="${TILE_SHOT}">`);
    expect(img.getAttribute('width')).toBe('1300');
    expect(img.getAttribute('height')).toBe('813');
  });
});

describe('Home Posterra panel screenshot', () => {
  test('POSTERRA.image points to the new file at 1300 x 813 with the same alt', () => {
    expect((POSTERRA as any).image).toEqual({ src: SHOT, width: 1300, height: 813, alt: LEDGER_ALT });
  });

  test('rendered panel image', () => {
    renderAt('/');
    const panel = screen.getByRole('main').querySelector('#posterra');
    if (!panel) throw new Error('No #posterra panel on Home');
    const img = panel.querySelector(`img[src="${SHOT}"]`);
    if (!img) throw new Error(`No <img src="${SHOT}"> in the Home Posterra panel`);
    expect(img.getAttribute('width')).toBe('1300');
    expect(img.getAttribute('height')).toBe('813');
    expect(img.getAttribute('alt')).toBe(LEDGER_ALT);
  });
});

describe('Products page screenshots', () => {
  test('introduction screenshot uses the new file, 1300 x 813, same alt', () => {
    renderAt('/products');
    const section = screen.getByRole('main').querySelector('section#posterra');
    if (!section) throw new Error('No section#posterra on /products');
    const img = section.querySelector(`img[src="${SHOT}"]`);
    if (!img) throw new Error(`No <img src="${SHOT}"> in #posterra`);
    expect(img.getAttribute('width')).toBe('1300');
    expect(img.getAttribute('height')).toBe('813');
    expect(img.getAttribute('alt')).toBe(LEDGER_ALT);
  });

  test.each(GALLERY.map((gi, i) => [gi.src, i] as [string, number]))(
    'gallery figure %s uses the new file, 1300 x 813, same alt and caption',
    (src, i) => {
      renderAt('/products');
      const main = screen.getByRole('main');
      const gi = GALLERY[i];
      const img = main.querySelector(`img[src="${src}"]`);
      if (!img) throw new Error(`No <img src="${src}"> on /products`);
      expect(img.getAttribute('width')).toBe('1300');
      expect(img.getAttribute('height')).toBe('813');
      expect(img.getAttribute('alt')).toBe(gi.alt);
      const fig = img.closest('figure');
      if (!fig) throw new Error(`${src} is not inside a <figure>`);
      const cap = fig.querySelector('figcaption');
      expect(cap).not.toBeNull();
      expect(norm(cap!.textContent)).toBe(gi.caption);
    },
  );
});
