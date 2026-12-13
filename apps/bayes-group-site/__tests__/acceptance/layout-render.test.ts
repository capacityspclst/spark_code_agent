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

function renderAt(path: string) {
  return render(
    React.createElement(MemoryRouter, { initialEntries: [path] }, React.createElement(AppRoutes)),
  );
}

const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

afterEach(() => cleanup());

// Header sections and their pages (Phase 2 navigation). Contact is reached through the CTA.
const NAV: Array<[string, string]> = [
  ['Solutions', '/solutions'],
  ['Industries', '/industries'],
  ['Services', '/services'],
  ['Fractional AI Leadership', '/services/fractional-ai-leadership'],
  ['AI FinOps & Governance', '/services/ai-finops-governance'],
  ['Agentic AI Engineering', '/services/agentic-ai-engineering'],
  ['Posterra Implementation', '/services/posterra-implementation'],
  ['Engagements', '/engagements'],
  ['How we build', '/systems'],
  ['Posterra', '/posterra'],
  ['Capabilities', '/posterra/capabilities'],
  ['Architecture and deployment', '/posterra/architecture'],
  ['Posterra Code', '/posterra/code'],
  ['Starter kits', '/posterra/starter-kits'],
  ['Implementation and support', '/services/posterra-implementation'],
  ['Free tools', '/tools'],
  ['Skill builder', '/tools/skill-builder'],
  ['Posterra Code', '/posterra/code'],
  ['Training', '/training'],
  ['Insights', '/insights'],
  ['About', '/about'],
];

// Footer internal links, in order: Services group, Posterra overview, Company group.
const FOOTER_LINKS: Array<[string, string]> = [
  ['By problem', '/solutions'],
  ['Industries', '/industries'],
  ['Training', '/training'],
  ['Fractional AI Leadership', '/services/fractional-ai-leadership'],
  ['AI FinOps & Governance', '/services/ai-finops-governance'],
  ['Agentic AI Engineering', '/services/agentic-ai-engineering'],
  ['Posterra Implementation', '/services/posterra-implementation'],
  ['Engagements', '/engagements'],
  ['How we build', '/systems'],
  ['Overview', '/posterra'],
  ['Capabilities', '/posterra/capabilities'],
  ['Architecture', '/posterra/architecture'],
  ['Posterra Code', '/posterra/code'],
  ['Starter kits', '/posterra/starter-kits'],
  ['About', '/about'],
  ['Insights', '/insights'],
  ['Free tools', '/tools'],
  ['Contact', '/contact'],
  ['Privacy', '/privacy'],
];

const ROUTES: Array<[string, string, string]> = [
  ['/', 'Milwaukee AI Consulting & Custom AI Development | The Bayes Group', 'AI that works. Evidence that proves it.'],
  ['/services', 'AI Consulting Services | The Bayes Group', 'Services'],
  ['/systems', 'Agentic AI Systems Engineering | The Bayes Group', 'Systems engineering'],
  ['/training', 'AI Training for Executives and Teams | The Bayes Group', 'Training'],
  ['/engagements', 'AI Consulting Engagements for SMBs and Enterprise | The Bayes Group', 'Engagements'],
  ['/about', 'About The Bayes Group | Milwaukee AI Consultancy', 'About'],
  ['/contact', 'Contact The Bayes Group | Book an AI Consultation', 'Book a consultation'],
  ['/this-page-does-not-exist', 'Page not found | The Bayes Group', 'Page not found'],
];

describe.each(ROUTES)('page %s', (path, title, h1Text) => {
  test('sets the document title', () => {
    document.title = '';
    renderAt(path);
    expect(document.title).toBe(title);
  });

  test('has exactly one h1 with the expected text', () => {
    const { container } = renderAt(path);
    const h1s = container.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(norm(h1s[0].textContent)).toBe(h1Text);
  });

  test('uses header, nav, main and footer landmarks', () => {
    renderAt(path);
    const banner = screen.getByRole('banner');
    expect(banner.tagName).toBe('HEADER');
    expect(banner.querySelector('nav')).not.toBeNull();
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('main').tagName).toBe('MAIN');
    expect(screen.getByRole('contentinfo').tagName).toBe('FOOTER');
  });

  test('header has the wordmark home link, nav links and the CTA', () => {
    renderAt(path);
    const banner = screen.getByRole('banner');
    const homeLinks = within(banner)
      .getAllByRole('link', { name: /The Bayes Group/, hidden: true })
      .filter((a) => a.getAttribute('href') === '/');
    expect(homeLinks.length).toBeGreaterThan(0);
    expect(homeLinks[0].querySelector('svg')).not.toBeNull();
    for (const [label, to] of NAV) {
      const links = within(banner).getAllByRole('link', { name: label, hidden: true });
      expect(links.some((a) => a.getAttribute('href') === to)).toBe(true);
    }
    const cta = within(banner).getAllByRole('link', { name: 'Book a consultation', hidden: true });
    expect(cta.some((a) => a.getAttribute('href') === '/contact')).toBe(true);
  });

  test('footer has the wordmark, line, the link groups and copyright', () => {
    renderAt(path);
    const footer = screen.getByRole('contentinfo');
    expect(footer.querySelector('svg')).not.toBeNull();
    const text = norm(footer.textContent);
    expect(text).toContain('The Bayes Group');
    expect(text).toContain('Fractional AI leadership, AI FinOps and governance, agentic AI engineering and training.');
    expect(text).toContain('\u00a9 2026 The Bayes Group LLC');
    const internal = Array.from(footer.querySelectorAll('a'))
      .map((a) => [norm(a.textContent), a.getAttribute('href') || ''])
      .filter(([, href]) => href.startsWith('/') && href !== '/');
    expect(internal).toEqual(FOOTER_LINKS);
  });
});

describe('mobile menu', () => {
  test('Menu button opens and closes the navigation links', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const banner = screen.getByRole('banner');
    const btn = within(banner).getByRole('button', { name: /menu/i });
    expect(btn.getAttribute('aria-expanded')).toBe('false');
    const controlsId = btn.getAttribute('aria-controls');
    expect(controlsId).toBeTruthy();

    await user.click(btn);
    expect(btn.getAttribute('aria-expanded')).toBe('true');
    const panel = document.getElementById(controlsId as string);
    expect(panel).not.toBeNull();
    for (const [label, to] of NAV) {
      // Starter kits sits under both Posterra and Free tools.
      const links = within(panel as HTMLElement).getAllByRole('link', { name: label });
      expect(links.every((l) => l.getAttribute('href') === to)).toBe(true);
    }
    const cta = within(panel as HTMLElement).getByRole('link', { name: 'Book a consultation' });
    expect(cta.getAttribute('href')).toBe('/contact');

    await user.click(btn);
    expect(btn.getAttribute('aria-expanded')).toBe('false');
  });
});

describe('not found page', () => {
  test('unknown route shows Page not found with a link home', () => {
    renderAt('/no/such/page');
    const main = screen.getByRole('main');
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toBe('Page not found');
    const homeLinks = Array.from(main.querySelectorAll('a')).filter(
      (a) => a.getAttribute('href') === '/',
    );
    expect(homeLinks.length).toBeGreaterThan(0);
  });
});
