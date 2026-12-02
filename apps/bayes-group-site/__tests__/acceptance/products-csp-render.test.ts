/**
 * @jest-environment jsdom
 */
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');

function renderAt(p: string) {
  return render(
    React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)),
  );
}

const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

afterEach(() => cleanup());

const ROUTES = [
  '/',
  '/services',
  '/products',
  '/systems',
  '/training',
  '/engagements',
  '/about',
  '/contact',
  '/no-such-page',
];

function assertNoInline(container: Element, label: string) {
  const styled = Array.from(container.querySelectorAll('[style]'));
  if (styled.length) {
    throw new Error(
      `${label} has style attributes: ${styled.map((e) => e.outerHTML.slice(0, 120)).join(' | ')}`,
    );
  }
  const scripts = Array.from(container.querySelectorAll('script'));
  if (scripts.length) {
    throw new Error(`${label} renders script elements: ${scripts.map((s) => s.outerHTML.slice(0, 120)).join(' | ')}`);
  }
}

function assertProductsPage(container: Element) {
  const main = container.querySelector('main');
  if (!main) throw new Error('No <main> on /products');
  const h1s = main.querySelectorAll('h1');
  expect(h1s).toHaveLength(1);
  expect(norm(h1s[0].textContent)).toBe('Products');
  if (!main.querySelector('section#posterra')) throw new Error('No <section id="posterra"> on /products');
}

describe.each(ROUTES)('changed header, footer and pages on %s', (p) => {
  test('rendered page has no style attributes and no inline scripts', () => {
    const { container } = renderAt(p);
    if (p === '/products') assertProductsPage(container);
    assertNoInline(container, p);
  });
});

describe('phone Menu panel with the Products link', () => {
  test.each(['/', '/products'])('opened menu on %s has no style attributes or scripts', async (p) => {
    const user = userEvent.setup();
    const { container } = renderAt(p);
    const banner = screen.getByRole('banner');
    const btn = within(banner).getByRole('button', { name: /menu/i });
    await user.click(btn);
    expect(btn.getAttribute('aria-expanded')).toBe('true');
    assertNoInline(container, `${p} with the Menu open`);
  });
});
