/**
 * @jest-environment jsdom
 */
// Phase 4 (Posterra product experience, 2026-12): /posterra, /posterra/capabilities, /posterra/architecture.
import * as React from 'react';
import * as fs from 'fs';
import * as path from 'path';
import { render, screen, within, cleanup, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  PILLARS, AUDIENCES, GALLERY, HERO, BOUNDARIES, BOUNDARY_NOTE, DEPLOYMENT, INTEGRATIONS, OPEN_SOURCE, RELEASE, PATHS,
  POSTERRA_REPO, POSTERRA_DEMO_URL, ARCHITECTURE,
} from '../../src/content/posterra';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter, useLocation } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');
const { PAGES, buildJsonLd } = require('../../src/seo');

const ROOT = path.resolve(__dirname, '..', '..');
const norm = (s: string | null | undefined) => (s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
const PAGE_PATHS: string[] = (PAGES as any[]).map((p) => p.path);
const allText = (o: unknown) => JSON.stringify(o);
const CONTENT = [HERO, PILLARS, AUDIENCES, GALLERY, BOUNDARIES, BOUNDARY_NOTE, DEPLOYMENT, INTEGRATIONS, OPEN_SOURCE, RELEASE, PATHS, ARCHITECTURE];

let lastPath = '';
function PathProbe() {
  lastPath = useLocation().pathname;
  return null;
}
function renderAt(p: string) {
  return render(
    React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes), React.createElement(PathProbe)),
  );
}
afterEach(() => cleanup());

function pngSize(file: string): [number, number] {
  const b = fs.readFileSync(file);
  expect(b.subarray(1, 4).toString()).toBe('PNG');
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

describe('content rules (brief section 13)', () => {
  test('five pillars in the brief order, each with capabilities, documentation and honest roadmap', () => {
    expect(PILLARS.map((p) => p.name)).toEqual(['Build', 'Connect', 'Observe', 'Govern', 'Optimize']);
    for (const p of PILLARS) {
      expect(p.capabilities.length).toBeGreaterThanOrEqual(4);
      for (const c of p.capabilities) {
        expect([c.name, (c.doc || '').startsWith(`${POSTERRA_REPO}/blob/main/docs/`)]).toEqual([c.name, true]);
      }
    }
  });

  test('messaging for every audience the brief names', () => {
    expect(AUDIENCES.map((a) => a.who)).toEqual([
      'Business executives', 'CIOs and CTOs', 'AI engineering teams', 'Developers', 'Platform engineers',
      'Security and governance teams', 'Finance and FinOps teams',
    ]);
  });

  test('no prices, guarantees, compliance promises or unshipped labels', () => {
    const t = allText(CONTENT);
    expect(t).not.toMatch(/\$\s?\d|per seat|per month|\bpricing\b|\bprices\b|\bfree trial\b/i);
    expect(t).not.toMatch(/guarantee|fully compliant|ensures? compliance|certified|generally available|\bGA\b|enterprise edition/i);
    expect(t).not.toMatch(/\b(example|examples|illustrative|placeholder|lorem)\b/i);
    expect(t).toContain('it is not a certification or legal advice');
  });

  test('the boundaries are stated: Posterra sees only what it is connected to', () => {
    expect(BOUNDARY_NOTE).toMatch(/does not see or govern AI it is not connected to/);
    expect(BOUNDARIES.length).toBeGreaterThanOrEqual(5);
    for (const b of BOUNDARIES) expect(b.needs.length).toBeGreaterThan(10);
  });

  test('screenshots are real Posterra 0.6.0 screens at 1300x813, all present', () => {
    for (const src of [HERO.image.src, ...GALLERY.map((s) => s.src)]) {
      expect(src).toMatch(/^\/images\/posterra-[\w-]+-2026-12\.png$/);
      expect(pngSize(path.join(ROOT, 'public', src))).toEqual([1300, 813]);
    }
    expect(new Set(GALLERY.map((s) => s.src)).size).toBe(GALLERY.length);
  });

  test('the version shown matches the structured data', () => {
    const graph = JSON.parse(buildJsonLd('/posterra'))['@graph'];
    const app = graph.find((n: any) => n['@type'] === 'SoftwareApplication');
    expect(app.softwareVersion).toBe(RELEASE.version);
    expect(app.license).toBe('https://www.apache.org/licenses/LICENSE-2.0');
  });

  test('every internal path link goes to a real page', () => {
    for (const p of PATHS) {
      if (p.link.to) expect([p.id, PAGE_PATHS.includes(p.link.to.split('#')[0])]).toEqual([p.id, true]);
      else expect(p.link.href).toMatch(/^https:\/\//);
    }
  });
});

describe('/posterra', () => {
  test('under the ways to start, a note points to the free starter kits and says demonstration only', () => {
    renderAt('/posterra');
    const main = screen.getByRole('main');
    const note = main.querySelector('#paths-title')!.closest('section')!.querySelector('.path-note') as HTMLElement;
    const link = within(note).getByRole('link', { name: 'Build a free starter kit' });
    expect(link.getAttribute('href')).toBe('/posterra/starter-kits');
    expect(note.textContent).toContain('For demonstration only.');
  });

  test('hero: tabs, h1, demo and source open in a new tab and say so, version line', () => {
    renderAt('/posterra');
    const main = screen.getByRole('main');
    const tabs = within(main).getByRole('navigation', { name: 'Posterra pages' });
    expect(within(tabs).getAllByRole('link').map((a) => [norm(a.textContent), a.getAttribute('href')])).toEqual([
      ['Overview', '/posterra'],
      ['Capabilities', '/posterra/capabilities'],
      ['Architecture', '/posterra/architecture'],
      ['Posterra Code', '/posterra/code'],
      ['Starter kits', '/posterra/starter-kits'],
    ]);
    expect(within(tabs).getByRole('link', { name: 'Overview' }).getAttribute('aria-current')).toBe('page');
    expect(norm(within(main).getByRole('heading', { level: 1 }).textContent)).toBe('One control plane for your AI ecosystem.');
    for (const [name, href] of [['Try the live demo', POSTERRA_DEMO_URL], ['View source on GitHub', POSTERRA_REPO]]) {
      const a = within(main).getAllByRole('link', { name: `${name} (opens in a new tab)` })[0];
      expect(a.getAttribute('href')).toBe(href);
      expect(a.getAttribute('target')).toBe('_blank');
      expect((a.getAttribute('rel') || '').split(' ')).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
    }
    expect(norm(main.textContent)).toContain(`Version ${RELEASE.version}`);
  });

  test('pillars link to their capability sections; gallery images are lazy, captioned and open full size', () => {
    renderAt('/posterra');
    const main = screen.getByRole('main');
    expect(Array.from(main.querySelectorAll('.pillar-card__link')).map((a) => a.getAttribute('href'))).toEqual(
      PILLARS.map((p) => `/posterra/capabilities#${p.id}`),
    );
    const figs = Array.from(main.querySelectorAll('.shot-gallery figure'));
    expect(figs).toHaveLength(GALLERY.length);
    figs.forEach((f, i) => {
      const img = f.querySelector('img')!;
      expect(img.getAttribute('alt')).toBe(GALLERY[i].alt);
      expect(img.getAttribute('loading')).toBe('lazy');
      expect(f.querySelector('a')!.getAttribute('href')).toBe(GALLERY[i].src);
      expect(norm(f.querySelector('figcaption')!.textContent)).toBe(GALLERY[i].caption);
    });
  });

  test('every conversion path the brief asks for is on the page', () => {
    renderAt('/posterra');
    const text = norm(screen.getByRole('main').textContent);
    for (const t of ['Try the live demo', 'View the source', 'Read the documentation', 'Request a guided demo', 'Discuss implementation', 'Explore ongoing support']) {
      expect(text).toContain(t);
    }
    expect(screen.getByRole('main').querySelector('a[href="/posterra/architecture#boundaries"]')).not.toBeNull();
  });

  test('the old /products address lands on /posterra', async () => {
    renderAt('/products');
    await waitFor(() => expect(lastPath).toBe('/posterra'));
    expect(fs.readFileSync(path.join(ROOT, 'public', '_redirects'), 'utf8')).toMatch(/^\/products \/posterra 301$/m);
  });
});

describe('/posterra/capabilities', () => {
  test('one section per pillar, every capability marked Available with documentation, roadmap boxed apart', () => {
    renderAt('/posterra/capabilities');
    const main = screen.getByRole('main');
    expect(norm(within(main).getByRole('heading', { level: 1 }).textContent)).toBe('What Posterra does today');
    for (const p of PILLARS) {
      const sec = main.querySelector(`section#${p.id}`)!;
      expect(norm(sec.querySelector('h2')!.textContent)).toBe(p.name);
      const cards = Array.from(sec.querySelectorAll('.capability-card'));
      expect(cards.map((c) => norm(c.querySelector('h3')!.textContent))).toEqual(p.capabilities.map((c) => c.name));
      cards.forEach((c, i) => {
        // Merged to Posterra main after the release: "Next release" instead of "Available in <version>".
        const want = p.capabilities[i].next ? 'Next release' : `Available in ${RELEASE.version}`;
        expect(norm(c.querySelector('.status-badge')!.textContent)).toBe(want);
        expect(c.querySelector('a')!.getAttribute('target')).toBe('_blank');
      });
      const road = sec.querySelector('.roadmap-box');
      expect(Array.from(road ? road.querySelectorAll('li') : []).map((l) => norm(l.textContent))).toEqual(p.roadmap.map(norm));
      if (road) expect(norm(road.querySelector('.status-badge')!.textContent)).toBe('Roadmap');
    }
  });

  test('Beta matches what Posterra marks Beta (founder 2026-12-07), and no blanket testing claim', () => {
    renderAt('/posterra/capabilities');
    const main = screen.getByRole('main');
    const beta = Array.from(main.querySelectorAll('.capability-card'))
      .filter((c) => c.querySelector('.status-badge--beta'))
      .map((c) => norm(c.querySelector('h3')!.textContent));
    expect(beta.sort()).toEqual(['AI estate', 'AI ledger', 'AI usage', 'Connector Hub', 'Model aliases', 'Savings']);
    for (const c of Array.from(main.querySelectorAll('.capability-card'))) {
      expect(norm(c.querySelector('.status-badge')!.textContent)).toMatch(new RegExp(`^(Available in ${RELEASE.version.replace(/\./g, '\\.')}|Next release)$`));
    }
    const legend = norm(main.querySelector('.status-legend')!.textContent);
    expect(legend).toContain('Beta');
    expect(legend).toContain('checks against real provider accounts');
    expect(norm(main.textContent)).not.toMatch(/tested against real systems/i);
    cleanup();
    renderAt('/posterra');
    const chips = Array.from(screen.getByRole('main').querySelectorAll('.pillar-card__list li')).map((l) => norm(l.textContent));
    expect(chips).toContain('AI estate Beta');
    expect(chips).toContain('AI gateway');
    expect(norm(screen.getByRole('main').textContent)).not.toMatch(/tested against real systems/i);
  });

  test('capabilities merged after the release say so, and the legend explains it (2026-12-12 Posterra sync)', () => {
    renderAt('/posterra/capabilities');
    const main = screen.getByRole('main');
    const next = Array.from(main.querySelectorAll('.capability-card'))
      .filter((c) => c.querySelector('.status-badge--next'))
      .map((c) => norm(c.querySelector('h3')!.textContent));
    expect(next.sort()).toEqual(PILLARS.flatMap((p) => p.capabilities.filter((c) => c.next).map((c) => c.name)).sort());
    expect(next).toContain('Posterra Code');
    expect(norm(main.querySelector('.status-legend')!.textContent)).toContain('Next release');
    expect(norm(main.textContent)).not.toMatch(/companion extension/i);
  });

  test('documentation links are named for their capability', () => {
    renderAt('/posterra/capabilities');
    const a = screen.getByRole('link', { name: 'Documentation for AI ledger (opens in a new tab)' });
    expect(a.getAttribute('href')).toBe(`${POSTERRA_REPO}/blob/main/docs/ai-ledger.md`);
  });
});

describe('/posterra/architecture', () => {
  test('the diagram shows every element the brief lists, and marks what needs an integration', () => {
    renderAt('/posterra/architecture');
    const fig = screen.getByRole('main').querySelector('figure.arch')!;
    const t = norm(fig.textContent);
    for (const s of ['People', 'AI agents', 'AI applications', 'Business systems', 'Posterra', 'AI gateway', 'Observability', 'Governance', 'Cost optimization', 'Local models', 'Cloud model providers', 'Other gateways']) {
      expect([s, t.includes(s)]).toEqual([s, true]);
    }
    expect(fig.querySelector('.arch__box--dashed')!.textContent).toContain('AI outside Posterra');
    expect(norm(fig.querySelector('figcaption')!.textContent)).toMatch(/Dashed: AI that Posterra sees only through connections and imports you set up/);
  });

  test('boundaries table, deployment options, integrations and releases', () => {
    renderAt('/posterra/architecture');
    const main = screen.getByRole('main');
    const rows = Array.from(main.querySelectorAll('#boundaries tbody tr'));
    expect(rows.map((r) => norm(r.querySelector('th')!.textContent))).toEqual(BOUNDARIES.map((b) => b.area));
    expect(Array.from(rows[0].querySelectorAll('td')).map((td) => td.getAttribute('data-label'))).toEqual(['What Posterra sees', 'What it needs']);
    expect(Array.from(main.querySelectorAll('#deployment .deploy-card h3')).map((h) => norm(h.textContent))).toEqual(DEPLOYMENT.map((d) => d.name));
    expect(Array.from(main.querySelectorAll('#integrations .integration-group h3')).map((h) => norm(h.textContent))).toEqual(INTEGRATIONS.map((i) => i.title));
    expect(Array.from(main.querySelectorAll('.release-list__version')).map((v) => v.textContent)).toEqual(RELEASE.history.map((r) => r.version));
    expect(norm(main.textContent)).toContain('Apache License 2.0');
  });

  test('breadcrumb and current tab', () => {
    renderAt('/posterra/architecture');
    const main = screen.getByRole('main');
    expect(within(main).getByRole('navigation', { name: 'Breadcrumb' }).querySelector('a')!.getAttribute('href')).toBe('/posterra');
    const tabs = within(main).getByRole('navigation', { name: 'Posterra pages' });
    expect(within(tabs).getByRole('link', { name: 'Architecture' }).getAttribute('aria-current')).toBe('page');
  });
});

describe('navigation', () => {
  test('the Posterra menu lists its pages and implementation; Posterra is current on subpages', async () => {
    const user = userEvent.setup();
    renderAt('/posterra/capabilities');
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(Array.from(nav.querySelectorAll('a.nav-link[data-active="true"]')).map((a) => norm(a.textContent))).toEqual(['Posterra']);
    const toggle = within(nav).getByRole('button', { name: 'Posterra pages' });
    await user.click(toggle);
    const menu = document.getElementById(toggle.getAttribute('aria-controls')!)!;
    expect(within(menu).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual([
      '/posterra', '/posterra/capabilities', '/posterra/architecture', '/posterra/code', '/posterra/starter-kits', '/services/posterra-implementation',
    ]);
  });
});
