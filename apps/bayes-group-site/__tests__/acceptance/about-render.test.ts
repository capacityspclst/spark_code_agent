/**
 * @jest-environment jsdom
 */
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import { MISSION, WHY_BAYES, FOUNDERS, VALUES } from '../../src/content/about';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');

function renderAt(path: string) {
  return render(
    React.createElement(MemoryRouter, { initialEntries: [path] }, React.createElement(AppRoutes)),
  );
}

const norm = (s: string | null | undefined) =>
  (s || '').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();

function ancestorWhere(start: Element, scope: Element, pred: (el: Element) => boolean): Element {
  let el: Element | null = start;
  while (el) {
    if (pred(el)) return el;
    if (el === scope) break;
    el = el.parentElement;
  }
  throw new Error('No ancestor matched');
}

afterEach(() => cleanup());

describe('about page rendering', () => {
  test('h1 About, mission and Why Bayes', () => {
    renderAt('/about');
    const main = screen.getByRole('main');
    expect(norm(within(main).getByRole('heading', { level: 1 }).textContent)).toBe('About');
    const text = norm(main.textContent);
    expect(text).toContain(norm(MISSION));
    expect(within(main).getAllByRole('heading', { name: /Why Bayes/i }).length).toBeGreaterThan(0);
    expect(text).toContain(norm(WHY_BAYES));
    expect(WHY_BAYES).toMatch(/Bayesian/i);
    expect(WHY_BAYES).toMatch(/updat/i);
    expect(WHY_BAYES).toMatch(/engagement/i);
  });

  test('one founder card for John Platais, no placeholders', () => {
    renderAt('/about');
    const main = screen.getByRole('main');
    const f: any = (FOUNDERS as any[])[0];
    const names = within(main).getAllByText('John Platais');
    const parts = [f.name, f.role, ...f.credentials].map((p: string) => norm(p));
    const card = ancestorWhere(names[0], main, (el) => parts.every((p) => norm(el.textContent).includes(p)));
    expect(card).not.toBe(main);
    const t = norm(card.textContent);
    expect(t).not.toMatch(/placeholder/i);
    expect(t).not.toContain('Co-founder');
    expect(norm(main.textContent)).not.toContain('Founder Name');
  });

  test('four values rendered', () => {
    renderAt('/about');
    const main = screen.getByRole('main');
    const text = norm(main.textContent);
    for (const title of ['Evidence over hype', 'Build to transfer', 'Vendor-neutral', 'Responsible by design']) {
      expect(within(main).getAllByText(title).length).toBeGreaterThan(0);
    }
    for (const v of VALUES as any[]) {
      expect(text).toContain(norm(v.description));
    }
  });
});
