/**
 * @jest-environment jsdom
 */
import * as React from 'react';
import { render, screen, within, cleanup, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

function renderAt(p: string) {
  return render(
    React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)),
  );
}

const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();
const ARTS: any[] = ARTICLES as any[];

afterEach(() => cleanup());

describe('Home Learn more links name their card', () => {
  test.each([
    ['AI FinOps & Governance', '/services/ai-finops-governance'],
    ['Agentic AI Engineering', '/services/agentic-ai-engineering'],
    ['Fractional AI Leadership', '/services/fractional-ai-leadership'],
    ['Training', '/training'],
  ])('Learn more about %s', (title, href) => {
    renderAt('/');
    const main = screen.getByRole('main');
    const link = within(main).getByRole('link', { name: `Learn more about ${title}` });
    expect(link.getAttribute('href')).toBe(href);
    const hidden = link.querySelector('.visually-hidden');
    if (!hidden) throw new Error(`Learn more link has no .visually-hidden span: ${link.outerHTML}`);
    expect(norm(hidden.textContent)).toBe(`about ${title}`);
    const clone = link.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.visually-hidden').forEach((e) => e.remove());
    expect(norm(clone.textContent)).toBe('Learn more');
  });
});

describe('Insights nav link is current on /insights and article pages', () => {
  test.each(['/insights', ...ARTS.map((a) => `/insights/${a.slug}`)])('%s', (p) => {
    renderAt(p);
    const banner = screen.getByRole('banner');
    const links = within(banner)
      .getAllByRole('link', { name: 'Insights', hidden: true })
      .filter((a) => a.getAttribute('href') === '/insights');
    expect(links.length).toBeGreaterThan(0);
    expect(links.some((a) => a.getAttribute('aria-current') === 'page')).toBe(true);
  });

  test('not current on /services', () => {
    renderAt('/services');
    const banner = screen.getByRole('banner');
    const links = within(banner)
      .getAllByRole('link', { name: 'Insights', hidden: true })
      .filter((a) => a.getAttribute('href') === '/insights');
    expect(links.length).toBeGreaterThan(0);
    for (const a of links) expect(a.getAttribute('aria-current')).not.toBe('page');
  });
});

describe('article body links', () => {
  test.each(ARTS.map((a) => [a.slug]))('%s renders link markup as links', (slug) => {
    renderAt(`/insights/${slug}`);
    const main = screen.getByRole('main');
    const text = norm(main.textContent);
    expect(text).not.toContain('](');
    expect(text).not.toContain('[book a consultation');
    const links = within(main)
      .getAllByRole('link', { name: 'book a consultation' })
      .filter((a) => a.getAttribute('href') === '/contact');
    expect(links).toHaveLength(1);
  });

  test('the Posterra link is a router link to /posterra', async () => {
    const user = userEvent.setup();
    renderAt('/insights/where-does-your-ai-money-go');
    const main = screen.getByRole('main');
    const link = within(main)
      .getAllByRole('link', { name: 'Posterra' })
      .find((a) => a.getAttribute('href') === '/posterra');
    expect(link).toBeTruthy();
    expect(norm(main.textContent)).not.toContain('[Posterra]');
    await user.click(link!);
    await waitFor(() =>
      expect(norm(within(screen.getByRole('main')).getByRole('heading', { level: 1 }).textContent)).toBe('One control plane for your AI ecosystem.'),
    );
  });

  test('body blocks use only p, h2 and ul shapes', () => {
    for (const a of ARTS) {
      expect(Object.keys(a).sort()).toEqual(['author', 'body', 'date', 'description', 'slug', 'title']);
      expect(a.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const b of a.body) {
        if (b.type === 'ul') {
          expect(Object.keys(b).sort()).toEqual(['items', 'type']);
          expect(Array.isArray(b.items)).toBe(true);
        } else {
          expect(['p', 'h2']).toContain(b.type);
          expect(Object.keys(b).sort()).toEqual(['text', 'type']);
          expect(typeof b.text).toBe('string');
        }
      }
    }
  });
});
