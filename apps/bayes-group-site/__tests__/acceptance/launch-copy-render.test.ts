/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as path from 'path';
import * as React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import * as HomeContent from '../../src/content/home';
import { CREDIBILITY, FOUNDER, CAPABILITIES } from '../../src/content/home';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');

const ROOT = path.resolve(__dirname, '..', '..');

function renderAt(p: string) {
  return render(
    React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)),
  );
}

const norm = (s: string | null | undefined) =>
  (s || '').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();

afterEach(() => cleanup());

const ROUTES = ['/', '/services', '/systems', '/training', '/engagements', '/about', '/contact', '/no-such-page'];

const STAFF_CLAIMS: RegExp[] = [
  /\bfounders\b/i,
  /co-founder/i,
  /\bour team\b/i,
  /dedicated senior team/i,
  /two credentialed/i,
  /credentialed data scientists/i,
];

function listFiles(dir: string): string[] {
  const out: string[] = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full));
    else out.push(full);
  }
  return out;
}

describe.each(ROUTES)('site-wide copy on %s', (p) => {
  test('no visible placeholder text or label', () => {
    const { container } = renderAt(p);
    expect(norm(container.textContent)).not.toMatch(/placeholder/i);
    for (const el of Array.from(container.querySelectorAll('[aria-label], [alt], [title]'))) {
      for (const attr of ['aria-label', 'alt', 'title']) {
        expect(el.getAttribute(attr) || '').not.toMatch(/placeholder/i);
      }
    }
  });

  test('no claims of several founders or a staff team', () => {
    const { container } = renderAt(p);
    const text = norm(container.textContent);
    for (const re of STAFF_CLAIMS) {
      if (re.test(text)) throw new Error(`${p} contains a staff/multi-founder claim matching ${re}`);
    }
  });

  test('every mailto link uses info@thebayesgroup.com', () => {
    const { container } = renderAt(p);
    const mailtos = Array.from(container.querySelectorAll('a'))
      .map((a) => a.getAttribute('href') || '')
      .filter((h) => h.toLowerCase().startsWith('mailto:'));
    expect(mailtos.length).toBeGreaterThan(0);
    for (const h of mailtos) expect(h).toMatch(/^mailto:info@thebayesgroup\.com(\?|$)/);
    expect(container.innerHTML).not.toContain('hello@thebayesgroup.com');
  });

  test('no employer named (no company suffixes)', () => {
    const { container } = renderAt(p);
    // The company's own legal name is allowed; employers are not.
    expect(norm(container.textContent).replace(/The Bayes Group LLC/g, 'The Bayes Group')).not.toMatch(/\b(Inc|LLC|Ltd|Corp|Corporation|GmbH)\b/);
  });
});

describe('home copy', () => {
  test('company proof first; the founder record is attributed to him', () => {
    expect(CREDIBILITY.note).toBe('Independent specialists work as our subcontractors, to our standards and under our direction.');
    renderAt('/');
    const text = norm(screen.getByRole('main').textContent);
    expect(text).toContain('is a listed inventor on 35 US patents');
    expect(text).toContain('Independent specialists work as our subcontractors, to our standards and under our direction.');
    expect(text).toContain('John Platais founded The Bayes Group and sets the standard every engagement is held to.');
    expect(FOUNDER.text.join(' ')).not.toMatch(/today leads/i);
  });

  test('Agentic AI Engineering card wording has no team claim', () => {
    const c = CAPABILITIES.items.find((x) => x.title === 'Agentic AI Engineering')!;
    expect(c.text).toContain('handed over with the knowledge to own them');
    renderAt('/');
    const text = norm(screen.getByRole('main').textContent);
    expect(text).toContain('handed over with the knowledge to own them');
    expect(text).not.toMatch(/Our team ensures/);
  });

  test('testimonial section is completely removed', () => {
    renderAt('/');
    const main = screen.getByRole('main');
    const text = norm(main.textContent);
    expect(text).not.toContain('Client name, Title, Company');
    expect(text).not.toContain('Placeholder quote for testimonial.');
    expect(text).not.toMatch(/Placeholder testimonial/i);
    expect(main.querySelector('blockquote')).toBeNull();
  });

  test('testimonial content constant is removed', () => {
    for (const k of Object.keys(HomeContent)) expect(k).not.toMatch(/testimonial/i);
    const src = listFiles(path.join(ROOT, 'src'))
      .filter((f) => /\.(ts|tsx)$/.test(f))
      .map((f) => fs.readFileSync(f, 'utf8'))
      .join('\n');
    expect(src).not.toContain('Placeholder quote for testimonial.');
    expect(src).not.toContain('Client name, Title, Company');
  });
});
