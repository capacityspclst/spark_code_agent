/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as path from 'path';
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import { SERVICE_SECTIONS } from '../../src/content/services';
import { HELP_OPTIONS, buildContactMailto } from '../../src/lib/contactForm';
import { FOOTER_LINE } from '../../src/content/site';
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
const { getPageMeta } = require('../../src/seo');
const { buildPageHtml } = require('../../src/entry-server');

const ROOT = path.resolve(__dirname, '..', '..');
const TEMPLATE = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

function renderAt(p: string) {
  return render(
    React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)),
  );
}

const norm = (s: string | null | undefined) =>
  (s || '').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ').trim();
const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const follows = (a: Node, b: Node) =>
  (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
const ownClasses = (el: Element) => (el.getAttribute('class') || '').split(/\s+/).filter(Boolean);

afterEach(() => cleanup());

// ---------- expected texts ----------
const INTRO =
  'See, control and cut what your organization spends on AI. We find every AI tool, agent and API key in use, put an owner and a budget on each, and keep sensitive data out of prompts. We run it on Posterra, our open-source control plane, or on the tools you already have.';
const ITEMS: Array<[string, string]> = [
  ['AI inventory and ownership', 'We find every AI tool, agent and API key in use, sanctioned or not, and give each one an owner.'],
  [
    'AI spend tracking and chargeback',
    'One monthly report of every AI cost, from seats and add-ons to API calls and GPUs, charged to the teams that use them.',
  ],
  ['Data-protection policies', 'Rules that block or redact customer data before a model ever sees the prompt.'],
  ['Cost reduction', 'We shadow-test cheaper or local models on real calls and switch only when the answers hold up.'],
  ['Compliance evidence', 'Evidence for the EU AI Act, ISO/IEC 42001 and the NIST AI RMF, drawn from what actually ran.'],
  [
    'Setup or ongoing management',
    'A one-time setup that hands the dashboards and runbooks to your team, or a monthly managed service with a spend review each month.',
  ],
];
const TYPICAL = '2 to 4 weeks to set up, then optional monthly management';
const LEAD = 'Four ways we help, from first strategy and custom systems to running all the AI you already use.';
const SHOT = '/images/posterra-ai-ledger-2026-12.png';
const SHOT_ALT = 'An AI spend report with every AI cost charged to a team';
const HOME_D =
  'AI consulting, custom development and AI operations in Milwaukee and across the US: we build AI systems and help you track, govern and cut AI spend.';
const SERVICES_D =
  'AI enablement, team training, custom AI development and AI operations that deliver measurable results for your business.';
const RUN_LINK = 'Have us run it for you';
const OPS_HREF = '/services#ai-operations';

// ---------- CSS helpers ----------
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
function allCss(): string {
  return listFiles(path.join(ROOT, 'src'))
    .filter((f) => f.endsWith('.css'))
    .map((f) => fs.readFileSync(f, 'utf8'))
    .join('\n')
    .replace(/\/\*[\s\S]*?\*\//g, '');
}
type Rule = { selector: string; body: string };
function cssRules(css: string): Rule[] {
  const out: Rule[] = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(css))) out.push({ selector: m[1].trim(), body: m[2] });
  return out;
}
function hasClass(selector: string, cls: string): boolean {
  return new RegExp(`\\.${escRe(cls)}(?![\\w-])`).test(selector);
}
function lastCompound(sel: string): string {
  const parts = sel.trim().split(/[\s>+~]+/).filter(Boolean);
  return parts[parts.length - 1] || '';
}
function targets(selector: string, cls: string): boolean {
  return selector.split(',').some((s) => hasClass(lastCompound(s), cls));
}
function blockAt(css: string, openIdx: number): { inner: string; end: number } {
  let depth = 1;
  let i = openIdx + 1;
  while (i < css.length && depth > 0) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}') depth--;
    i++;
  }
  return { inner: css.slice(openIdx + 1, i - 1), end: i };
}
function mediaBlocks(css: string, lo: number, hi: number): string[] {
  const out: string[] = [];
  const re = /@media[^{]*min-width\s*:\s*([\d.]+)(px|rem|em)[^{]*\{/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(css))) {
    const px = Number(m[1]) * (m[2] === 'px' ? 1 : 16);
    const { inner } = blockAt(css, re.lastIndex - 1);
    if (px >= lo && px <= hi) out.push(inner);
  }
  return out;
}
function stripAtBlocks(css: string): string {
  let out = '';
  let i = 0;
  while (i < css.length) {
    const at = css.indexOf('@', i);
    if (at === -1) {
      out += css.slice(i);
      break;
    }
    out += css.slice(i, at);
    const open = css.indexOf('{', at);
    const semi = css.indexOf(';', at);
    if (open === -1) break;
    if (semi !== -1 && semi < open) {
      i = semi + 1;
      continue;
    }
    i = blockAt(css, open).end;
  }
  return out;
}
function gtcValues(body: string): string[] {
  const out: string[] = [];
  const re = /grid-template-columns\s*:\s*([^;]+)/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) out.push(m[1].replace(/!important/i, '').trim());
  return out;
}
function tracks(value: string): string[] {
  const tokens: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of value) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (/\s/.test(ch) && depth === 0) {
      if (cur) tokens.push(cur);
      cur = '';
    } else cur += ch;
  }
  if (cur) tokens.push(cur);
  const out: string[] = [];
  for (const t of tokens) {
    const rep = t.match(/^repeat\(\s*(\d+)\s*,\s*([\s\S]+)\)$/);
    if (rep) {
      const inner = tracks(rep[2]);
      for (let i = 0; i < Number(rep[1]); i++) out.push(...inner);
    } else if (/^repeat\(/.test(t)) {
      out.push(t, t, t);
    } else out.push(t);
  }
  return out;
}
function chainClasses(from: Element | null, stop: Element): string[] {
  const out: string[] = [];
  let el: Element | null = from;
  while (el && el !== stop) {
    out.push(...ownClasses(el));
    el = el.parentElement;
  }
  return out;
}
// CSS bodies of rules that style this img: its own classes, or `img` under an ancestor class.
function imgRuleBody(img: Element, stop: Element): string {
  const own = ownClasses(img);
  const anc = chainClasses(img.parentElement, stop);
  return cssRules(allCss())
    .filter((r) =>
      r.selector.split(',').some((part) => {
        const last = lastCompound(part);
        if (own.some((c) => hasClass(last, c))) return true;
        return /^img(?![\w-])/.test(last) && anc.some((c) => hasClass(part, c));
      }),
    )
    .map((r) => r.body)
    .join(';');
}

// ---------- DOM helpers ----------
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

// ---------- content ----------
describe('services content: AI Operations', () => {
  test('fourth section after custom-development with exact texts', () => {
    const secs: any[] = SERVICE_SECTIONS as any[];
    expect(secs.map((s) => s.id)).toEqual(['enablement', 'training', 'custom-development', 'ai-operations']);
    const s = secs[3];
    expect(s.title).toBe('AI Operations');
    expect(s.typicalEngagement).toBe(TYPICAL);
    expect(s.intro).toBe(INTRO);
    expect(s.items.map((i: any) => [i.name, i.description])).toEqual(ITEMS);
    expect(s.items[5].link).toEqual({ label: 'See Posterra', to: '/products' });
  });
});

describe('Services page', () => {
  test('lead text', () => {
    renderAt('/services');
    const main = screen.getByRole('main');
    expect(norm(main.textContent)).toContain(LEAD);
  });

  test('AI Operations section renders with id, h2, eyebrow, intro, typical engagement and items', () => {
    renderAt('/services');
    const main = screen.getByRole('main');
    const ids = Array.from(main.querySelectorAll('#enablement, #training, #custom-development, #ai-operations')).map(
      (e) => e.id,
    );
    expect(ids).toEqual(['enablement', 'training', 'custom-development', 'ai-operations']);
    const section = main.querySelector('#ai-operations')!;
    const h2 = section.querySelector('h2');
    expect(h2).not.toBeNull();
    expect(norm(h2!.textContent)).toBe('AI Operations');
    const text = norm(section.textContent);
    expect(text.toLowerCase()).toContain('run and govern');
    expect(text).toContain(INTRO);
    expect(text).toMatch(new RegExp(`Typical engagement:?\\s*${escRe(TYPICAL)}`));
    let prev: Element = h2!;
    for (const [name, d] of ITEMS) {
      expect(text.toLowerCase()).toContain(name.toLowerCase());
      const el = deepest(section, d);
      expect(follows(prev, el)).toBe(true);
      prev = el;
    }
    expect(section.querySelectorAll('svg').length).toBeGreaterThanOrEqual(6);
    const see = Array.from(section.querySelectorAll('a')).filter((a) => norm(a.textContent) === 'See Posterra');
    expect(see).toHaveLength(1);
    expect(see[0].getAttribute('href')).toBe('/products');
    expect(section.querySelectorAll('[style]')).toHaveLength(0);
  });

  test('screenshot in the media slot the other sections use for their illustration', () => {
    renderAt('/services');
    const main = screen.getByRole('main');
    const section = main.querySelector('#ai-operations')!;
    const img = section.querySelector(`img[src="${SHOT}"]`);
    if (!img) throw new Error(`No <img src="${SHOT}"> in #ai-operations: ${section.outerHTML.slice(0, 600)}`);
    expect(img.getAttribute('width')).toBe('1300');
    expect(img.getAttribute('height')).toBe('813');
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('alt')).toBe(SHOT_ALT);
    expect(section.querySelectorAll('picture')).toHaveLength(0);
    expect(Array.from(section.querySelectorAll('img')).filter((i) => /\.jpg$/.test(i.getAttribute('src') || ''))).toHaveLength(0);

    // Same position as the photos in the other sections (relative to the h2 and the first item).
    const opsH2 = section.querySelector('h2')!;
    const opsFirst = deepest(section, ITEMS[0][1]);
    const opsPos = [follows(opsH2, img), follows(opsFirst, img)];
    const positions: boolean[][] = [];
    const chains: string[][] = [];
    for (const id of ['enablement', 'training', 'custom-development']) {
      const s = main.querySelector(`#${id}`)!;
      // Phase 2: the generated photos became brand illustrations (.service-art) in the same slot.
      const photo = s.querySelector('picture') || s.querySelector('img') || s.querySelector('.service-art');
      if (!photo) throw new Error(`No media in #${id}`);
      const data: any = (SERVICE_SECTIONS as any[]).find((x) => x.id === id);
      const first = deepest(s, data.items[0].description);
      positions.push([follows(s.querySelector('h2')!, photo), follows(first, photo)]);
      chains.push(chainClasses(photo.parentElement, s));
    }
    if (!positions.some((p) => p[0] === opsPos[0] && p[1] === opsPos[1])) {
      throw new Error(`Screenshot position ${JSON.stringify(opsPos)} differs from the photos ${JSON.stringify(positions)}`);
    }
    const opsChain = chainClasses(img.parentElement, section);
    const nonEmpty = chains.filter((c) => c.length);
    if (nonEmpty.length && !nonEmpty.some((c) => c.some((x) => opsChain.includes(x)))) {
      throw new Error(`Screenshot wrapper classes (${opsChain.join(' ')}) share none with the photo columns (${JSON.stringify(chains)})`);
    }

    const body = imgRuleBody(img, section);
    expect(body).toMatch(/border\s*:[^;]*1px[^;]*(var\(--color-(hairline|border)\)|#e3e8ef)/i);
    expect(body).toMatch(/border-radius\s*:\s*(var\(--radius-md\)|12px)/);
  });
});

// Home page coverage for AI Operations moved to home-redesign-2026.test.ts (Phase 2 redesign).

describe('Products page', () => {
  test('"Have us run it for you" text link below the Posterra button row', () => {
    renderAt('/');
    const homeMore = Array.from(screen.getByRole('main').querySelectorAll('a')).find(
      (a) => norm(a.textContent) === 'More about Posterra',
    )!;
    const moreClasses = ownClasses(homeMore);
    cleanup();
    renderAt('/products');
    const main = screen.getByRole('main');
    const section = main.querySelector('section#posterra');
    if (!section) throw new Error('No section#posterra on /products');
    const run = Array.from(main.querySelectorAll('a')).filter((a) => norm(a.textContent) === RUN_LINK);
    expect(run).toHaveLength(1);
    expect(section.contains(run[0])).toBe(true);
    expect(run[0].getAttribute('href')).toBe(OPS_HREF);
    const talk = Array.from(section.querySelectorAll('a')).find((a) => norm(a.textContent) === 'Talk to us about Posterra');
    if (!talk) throw new Error('No "Talk to us about Posterra" link');
    expect(talk.getAttribute('href')).toBe('/contact');
    expect(follows(talk, run[0])).toBe(true);
    const gh = within(section as HTMLElement).getAllByRole('link', { name: /^View Posterra on GitHub.*opens in a new tab/i });
    expect(gh).toHaveLength(1);
    const demo = Array.from(section.querySelectorAll('a')).find((a) => /^Try the live demo/.test(norm(a.textContent)));
    expect(demo).toBeTruthy();
    expect(follows(demo!, gh[0])).toBe(true);
    const shared = ownClasses(run[0]).filter((c) => moreClasses.includes(c));
    if (!shared.length) throw new Error(`"${RUN_LINK}" on /products is not in the text-link style (${ownClasses(run[0]).join(' ')})`);
    const arrow = run[0].querySelector('svg');
    expect(arrow).not.toBeNull();
    expect(arrow!.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('Contact form topic', () => {
  test('HELP_OPTIONS and the select', () => {
    expect([...HELP_OPTIONS]).toEqual(['AI Enablement', 'Training', 'Custom Development', 'AI Operations', 'Not sure yet']);
    renderAt('/contact');
    const form = screen.getByRole('main').querySelector('form') as HTMLElement;
    const select = within(form).getByLabelText(/^What can we help with\?/) as HTMLSelectElement;
    const opts = Array.from(select.querySelectorAll('option')).map((o) => norm(o.textContent));
    const i = opts.indexOf('AI Operations');
    expect(i).toBeGreaterThan(-1);
    expect(opts[i - 1]).toBe('Custom Development');
    expect(opts[i + 1]).toBe('Not sure yet');
  });

  test('mailto carries AI Operations', () => {
    const href = buildContactMailto({
      name: 'Test User',
      email: 'test.user@example.com',
      company: '',
      companySize: '',
      topic: 'AI Operations',
      message: 'We would like help tracking our AI spend.',
    } as any);
    expect(href).toContain('subject=' + encodeURIComponent('Consultation request: AI Operations'));
    const body = decodeURIComponent(href.split('body=')[1] || '');
    expect(body.split(/\r?\n/)).toContain('Topic: AI Operations');
  });
});

describe('Footer', () => {
  test.each(['/', '/services'])('footer on %s lists AI Operations first in Services, with the footer line', (p) => {
    expect(FOOTER_LINE).toBe('AI enablement, training, custom development and AI operations.');
    renderAt(p);
    const footer = screen.getByRole('contentinfo');
    expect(norm(footer.textContent)).toContain(FOOTER_LINE);
    const links = Array.from(footer.querySelectorAll('a'));
    const labels = links.map((a) => norm(a.textContent));
    const i = labels.indexOf('Custom Development');
    expect(i).toBeGreaterThan(0);
    expect(labels[i - 1]).toBe('AI Operations');
    expect(links[i - 1].getAttribute('href')).toBe(OPS_HREF);
    expect(labels.filter((l) => l === 'AI Operations')).toHaveLength(1);
  });
});

describe('Insights article link', () => {
  test('where-does-your-ai-money-go links AI Operations', () => {
    const a: any = (ARTICLES as any[]).find((x) => x.slug === 'where-does-your-ai-money-go');
    const last = a.body[a.body.length - 1];
    expect(last.text).toBe(
      'We built [Posterra](/products), an open-source platform that does this for every AI call in an organization: one gateway, one ledger with chargeback, budgets, and shadow tests of cheaper models. We also set up the same practices with the tools you already have, once or as a monthly managed service: see [AI Operations](/services#ai-operations), or [book a consultation](/contact).',
    );
    renderAt('/insights/where-does-your-ai-money-go');
    const main = screen.getByRole('main');
    const link = within(main)
      .getAllByRole('link', { name: 'AI Operations' })
      .filter((x) => x.getAttribute('href') === OPS_HREF);
    expect(link).toHaveLength(1);
    expect(norm(main.textContent)).not.toContain('](');
  });
});

describe('Search metadata', () => {
  test('descriptions and unchanged titles', () => {
    expect((getPageMeta('/') as any).description).toBe(HOME_D);
    expect((getPageMeta('/services') as any).description).toBe(SERVICES_D);
    expect((getPageMeta('/') as any).title).toBe('Milwaukee AI Consulting & Custom AI Development | The Bayes Group');
    expect((getPageMeta('/services') as any).title).toBe('AI Consulting Services | The Bayes Group');
  });

  test.each([
    ['/', HOME_D],
    ['/services', SERVICES_D],
  ])('buildPageHtml(%s) writes the description and og:description', (url, d) => {
    const doc = new DOMParser().parseFromString(buildPageHtml(TEMPLATE, url), 'text/html');
    const get = (k: string) =>
      Array.from(doc.querySelectorAll('meta'))
        .filter((m) => m.getAttribute('name') === k || m.getAttribute('property') === k)
        .map((m) => m.getAttribute('content'));
    expect(get('description')).toEqual([d]);
    expect(get('og:description')).toEqual([d]);
  });

  test('JSON-LD organization knowsAbout ends with the two new topics and keeps the home description', () => {
    const html: string = buildPageHtml(TEMPLATE, '/');
    const m = html.match(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/);
    if (!m) throw new Error('No JSON-LD on /');
    const org = JSON.parse(m[1])['@graph'].find((n: any) => n['@id'] === 'https://thebayesgroup.com/#organization');
    expect(org.description).toBe(HOME_D);
    expect(org.knowsAbout).toEqual([
      'Artificial intelligence',
      'Machine learning',
      'Data science',
      'AI governance',
      'AI training',
      'Agentic AI',
      'AI operations',
      'AI cost management',
    ]);
  });
});
