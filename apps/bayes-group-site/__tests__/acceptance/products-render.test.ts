/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as path from 'path';
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NAV_LINKS, PAGE_TITLES, getPageTitle } from '../../src/content/site';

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

const ROOT = path.resolve(__dirname, '..', '..');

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
const TITLE = 'Posterra: Open-Source AI Control Plane | The Bayes Group';
const DESCRIPTION =
  'Posterra by The Bayes Group: the open-source control plane for all AI use. Build AI agents without code, and see, price and govern every AI call, in one Helm chart.';
const LEAD = 'Software we build, run and release as open source.';
const TAG = 'Open source \u00b7 Apache-2.0';
const SUBTITLE = 'The control plane for all AI use';
const P1 =
  'Most organizations already use AI in dozens of places: sanctioned chatbots, shadow SaaS apps, scripts calling model APIs directly, and agents built by enthusiastic citizen developers. Few can say what it all costs, who owns which agent, or what data it touches.';
const P2 = 'Posterra gives people a safe place to build, and gives IT one place to run all of it.';
const HREF = 'https://github.com/capacityspclst/posterra';
const LEDGER_ALT = 'Posterra AI ledger: every AI cost charged to a cost center';
const LEDGER_SRC = '/images/posterra-ai-ledger-2026-12.png';
const BUILDERS = [
  'Drag-and-drop agents in Posterra Studio, a locked-down Langflow',
  'Approved components, templates and connectors only',
  'One gateway key per agent, with models switched behind the scenes',
  'Local open models, or frontier models where allowed',
];
const IT = [
  'Every AI app, agent and call in one inventory',
  'Policies that block or redact sensitive data before a model sees the prompt',
  'One ledger of every AI cost, charged back to cost centers',
  'Compliance evidence packs from runtime records, not spreadsheets',
];
const INSIDE: Array<[string, Array<[string, string]>]> = [
  [
    'Build',
    [
      ['Posterra Studio', 'A visual agent builder with single sign-in and an approved catalog.'],
      ['AI gateway', 'LiteLLM with model aliases, fallbacks, budgets and keys, for local models and 12 cloud providers.'],
      ['Connector Hub', 'Entra ID, ServiceNow, Workday, Salesforce, any REST API or MCP server, as governed tools.'],
    ],
  ],
  [
    'See',
    [
      ['AI estate', 'Find every AI app people use, sanctioned or not.'],
      ['AI ledger', 'One monthly bill with chargeback, GPU cost per token, seats and FOCUS export.'],
      ['Observability', 'OpenTelemetry traces, Grafana, Langfuse and alerts.'],
    ],
  ],
  [
    'Govern',
    [
      ['Policies', 'Rules on Open Policy Agent at the gateway and at connector actions, replayed on past calls before they go live.'],
      ['Agent inventory', 'Risk scores, owners, quarterly attestation and a kill switch.'],
      ['Compliance', 'Signed evidence packs for the EU AI Act, ISO/IEC 42001 and NIST AI RMF.'],
    ],
  ],
];
const GALLERY = [
  {
    src: '/images/posterra-policies-2026-12.png',
    width: '1300',
    height: '813',
    alt: 'Posterra policies: rules checked before every model call and connector action',
    caption: 'Policies: block, redact or log, and replay each policy on past calls first.',
  },
  {
    src: '/images/posterra-savings-2026-12.png',
    width: '1300',
    height: '813',
    alt: 'Posterra savings: shadow tests of cheaper models on real calls',
    caption: 'Savings: shadow-test a cheaper or local model on real calls before switching.',
  },
];
const RUNS_TEXT =
  'One Helm chart. The same chart runs on a laptop, an NVIDIA DGX Spark, or Azure Kubernetes Service and any other Kubernetes cluster.';
const BUILT_ON = 'Built on Langflow, LiteLLM, Open Policy Agent, Keycloak, OpenTelemetry and Kubernetes';
const CTA_HEADING = 'Have a system in mind?';

const NAV_ORDER: Array<[string, string]> = [
  ['Services', '/services'],
  ['Products', '/products'],
  ['Systems', '/systems'],
  ['Training', '/training'],
  ['Engagements', '/engagements'],
  ['Insights', '/insights'],
  ['About', '/about'],
  ['Contact', '/contact'],
];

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
      out.push(t, t);
    } else out.push(t);
  }
  return out;
}
const MONO_RE = /font-family\s*:[^;}]*(var\(--font-mono\)|monospace|ui-monospace)/i;
function isMono(el: Element, stop: Element, rules: Rule[]): boolean {
  let e: Element | null = el;
  while (e) {
    const cls = ownClasses(e);
    if (cls.some((c) => rules.some((r) => hasClass(r.selector, c) && MONO_RE.test(r.body)))) return true;
    if (e === stop) break;
    e = e.parentElement;
  }
  return false;
}
function chainClasses(from: Element, stop: Element): string[] {
  const out: string[] = [];
  let el: Element | null = from;
  while (el) {
    out.push(...ownClasses(el));
    if (el === stop) break;
    el = el.parentElement;
  }
  return out;
}
function lca(els: Element[]): Element {
  let el: Element | null = els[0];
  while (el && !els.every((x) => el!.contains(x))) el = el.parentElement;
  if (!el) throw new Error('No common ancestor');
  return el;
}

// n columns from a min-width media query between lo and hi px; one column outside media queries.
function expectColumns(label: string, from: Element, stop: Element, n: number, lo: number, hi: number) {
  const candidates = chainClasses(from, stop);
  if (!candidates.length) throw new Error(`${label}: the layout container (and its ancestors up to the section) has no class`);
  const css = allCss();
  const desktop = mediaBlocks(css, lo, hi)
    .flatMap((b) => cssRules(b))
    .filter((r) => candidates.some((c) => hasClass(r.selector, c)));
  const ok = desktop.some(
    (r) =>
      gtcValues(r.body).some((v) => tracks(v).length === n) ||
      (n === 2 && /flex-direction\s*:\s*row/i.test(r.body)),
  );
  if (!ok) {
    throw new Error(
      `${label}: no rule inside @media (min-width: ${lo}-${hi}px) gives classes ${candidates.join(', ')} ${n} columns`,
    );
  }
  for (const r of cssRules(stripAtBlocks(css))) {
    if (!candidates.some((c) => hasClass(r.selector, c))) continue;
    for (const v of gtcValues(r.body)) {
      if (tracks(v).length > 1) {
        throw new Error(`${label}: must be one column on phones, but "${r.selector}" sets grid-template-columns: ${v}`);
      }
    }
  }
}

// ---------- DOM helpers ----------
function productsMain() {
  renderAt('/products');
  return screen.getByRole('main');
}
function h(main: Element, tag: string, text: string): Element {
  const found = Array.from(main.querySelectorAll(tag)).filter((e) => norm(e.textContent) === text);
  if (found.length !== 1) {
    throw new Error(
      `Expected one <${tag}> "${text}" on /products, found ${found.length}. Headings: ${JSON.stringify(
        Array.from(main.querySelectorAll('h1,h2,h3')).map((x) => `${x.tagName}:${norm(x.textContent)}`),
      )}`,
    );
  }
  return found[0];
}
function leafWithText(scope: Element, text: string): Element | undefined {
  return Array.from(scope.querySelectorAll('*')).find(
    (e) => norm(e.textContent) === text && !Array.from(e.children).some((c) => norm(c.textContent) === text),
  );
}
function bandOf(main: Element, start: Element, stop: Element): Element {
  let el: Element = start;
  while (el.parentElement && el.parentElement !== main && !el.parentElement.contains(stop)) el = el.parentElement;
  return el;
}
function posterraSection(main: Element): Element {
  const s = main.querySelector('section#posterra');
  if (!s) throw new Error('No <section id="posterra"> on /products');
  return s;
}

// ---------- tests ----------
describe('menu, titles and description', () => {
  test('NAV_LINKS order includes Products after Services', () => {
    expect(NAV_LINKS.map((l: any) => [l.label, l.to])).toEqual(NAV_ORDER);
  });

  test('PAGE_TITLES.products and getPageTitle', () => {
    expect((PAGE_TITLES as any).products).toBe(TITLE);
    expect(getPageTitle('/products')).toBe(TITLE);
  });

  test('getPageMeta("/products") has the title and exact description', () => {
    const meta: any = getPageMeta('/products');
    expect(meta.path).toBe('/products');
    expect(meta.title).toBe(TITLE);
    expect(meta.description).toBe(DESCRIPTION);
  });

  test('document title on /products', () => {
    document.title = '';
    renderAt('/products');
    expect(document.title).toBe(TITLE);
  });

  test('header links are in order and Products is marked current only on /products', () => {
    renderAt('/products');
    const banner = screen.getByRole('banner');
    const seen: string[] = [];
    for (const a of Array.from(banner.querySelectorAll('a'))) {
      const pair = NAV_ORDER.find(([l, to]) => norm(a.textContent) === l && a.getAttribute('href') === to);
      if (pair && !seen.includes(pair[0])) seen.push(pair[0]);
    }
    expect(seen).toEqual(NAV_ORDER.map((p) => p[0]));
    const products = within(banner)
      .getAllByRole('link', { name: 'Products', hidden: true })
      .filter((a) => a.getAttribute('href') === '/products');
    expect(products.length).toBeGreaterThan(0);
    expect(products.some((a) => a.getAttribute('aria-current') === 'page')).toBe(true);
    cleanup();
    renderAt('/services');
    const banner2 = screen.getByRole('banner');
    const products2 = within(banner2)
      .getAllByRole('link', { name: 'Products', hidden: true })
      .filter((a) => a.getAttribute('href') === '/products');
    expect(products2.length).toBeGreaterThan(0);
    for (const a of products2) expect(a.getAttribute('aria-current')).not.toBe('page');
  });

  test('header has no dropdown menus', () => {
    renderAt('/products');
    const banner = screen.getByRole('banner');
    expect(banner.querySelectorAll('[aria-haspopup], details, select')).toHaveLength(0);
  });

  test('phone Menu panel lists Products after Services', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const banner = screen.getByRole('banner');
    const btn = within(banner).getByRole('button', { name: /menu/i });
    await user.click(btn);
    const panel = document.getElementById(btn.getAttribute('aria-controls') as string) as HTMLElement;
    expect(panel).not.toBeNull();
    const link = within(panel).getByRole('link', { name: 'Products' });
    expect(link.getAttribute('href')).toBe('/products');
    const labels = Array.from(panel.querySelectorAll('a'))
      .map((a) => norm(a.textContent))
      .filter((l) => NAV_ORDER.some((p) => p[0] === l));
    expect(labels).toEqual(NAV_ORDER.map((p) => p[0]));
  });

  test('footer has one Products link to /products', () => {
    renderAt('/about');
    const footer = screen.getByRole('contentinfo');
    const links = Array.from(footer.querySelectorAll('a')).filter((a) => norm(a.textContent) === 'Products');
    expect(links).toHaveLength(1);
    expect(links[0].getAttribute('href')).toBe('/products');
  });
});

describe('Products page header band', () => {
  test('eyebrow PRODUCTS, h1 Products and lead in the same band style as Contact', () => {
    const main = productsMain();
    const h1s = main.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    const h1 = h1s[0];
    expect(norm(h1.textContent)).toBe('Products');
    const section = posterraSection(main);
    const band = bandOf(main, h1, section);
    expect(band).not.toBe(main);
    expect(band.contains(section)).toBe(false);
    const eyebrow = Array.from(band.querySelectorAll('.eyebrow')).find(
      (e) => norm(e.textContent).toUpperCase() === 'PRODUCTS',
    );
    if (!eyebrow) throw new Error(`Products band has no .eyebrow "PRODUCTS". Band: ${band.outerHTML.slice(0, 500)}`);
    expect(follows(eyebrow, h1)).toBe(true);
    expect(norm(band.textContent)).toContain(LEAD);
    const productsClasses = ownClasses(band);
    cleanup();
    renderAt('/contact');
    const cmain = screen.getByRole('main');
    const ch1 = within(cmain).getByRole('heading', { level: 1 });
    const form = cmain.querySelector('form')!;
    const cband = bandOf(cmain, ch1, form);
    const shared = productsClasses.filter((c) => ownClasses(cband).includes(c));
    if (!shared.length) {
      throw new Error(
        `Products header band (classes: ${productsClasses.join(' ')}) shares no class with the Contact band (${ownClasses(cband).join(' ')})`,
      );
    }
  });
});

describe('Posterra introduction', () => {
  test('tag, h2, subtitle and paragraphs in order', () => {
    const main = productsMain();
    const section = posterraSection(main);
    const tag = leafWithText(section, TAG);
    if (!tag) throw new Error(`No tag "${TAG}" in #posterra: ${norm(section.textContent).slice(0, 300)}`);
    const h2 = section.querySelector('h2');
    expect(h2).not.toBeNull();
    expect(norm(h2!.textContent)).toBe('Posterra');
    const sub = leafWithText(section, SUBTITLE);
    if (!sub) throw new Error(`No subtitle "${SUBTITLE}" in #posterra`);
    const ps = Array.from(section.querySelectorAll('p'));
    const p1 = ps.find((p) => norm(p.textContent) === P1);
    const p2 = ps.find((p) => norm(p.textContent) === P2);
    if (!p1 || !p2) throw new Error(`#posterra paragraphs: ${JSON.stringify(ps.map((p) => norm(p.textContent)))}`);
    expect(follows(tag, h2!)).toBe(true);
    expect(follows(h2!, sub)).toBe(true);
    expect(follows(sub, p1)).toBe(true);
    expect(follows(p1, p2)).toBe(true);
  });

  test('tag uses the same class as the Home Posterra tag', () => {
    const main = productsMain();
    const tag = leafWithText(posterraSection(main), TAG)!;
    expect(tag).toBeTruthy();
    const pc = ownClasses(tag);
    cleanup();
    renderAt('/');
    const home = screen.getByRole('main').querySelector('#posterra');
    if (!home) throw new Error('No #posterra panel on Home');
    const htag = leafWithText(home, 'Open source');
    if (!htag) throw new Error('No "Open source" tag on Home');
    const shared = pc.filter((c) => ownClasses(htag).includes(c));
    if (!shared.length) {
      throw new Error(`Products tag classes (${pc.join(' ')}) share none with the Home tag (${ownClasses(htag).join(' ')})`);
    }
  });

  test('GitHub (primary) and Talk to us (secondary) buttons', () => {
    const main = productsMain();
    const section = posterraSection(main) as HTMLElement;
    const gh = within(section).getAllByRole('link', { name: /^View Posterra on GitHub.*opens in a new tab/i });
    expect(gh).toHaveLength(1);
    const a = gh[0];
    expect(a.getAttribute('href')).toBe(HREF);
    expect(a.getAttribute('target')).toBe('_blank');
    const rel = (a.getAttribute('rel') || '').split(/\s+/);
    expect(rel).toContain('noopener');
    expect(rel).toContain('noreferrer');
    const hidden = a.querySelector('.visually-hidden');
    if (!hidden) throw new Error(`GitHub link has no .visually-hidden span: ${a.outerHTML}`);
    expect(norm(hidden.textContent)).toBe('(opens in a new tab)');
    const talk = Array.from(section.querySelectorAll('a')).find((x) => norm(x.textContent) === 'Talk to us about Posterra');
    if (!talk) throw new Error('No "Talk to us about Posterra" link in #posterra');
    expect(talk.getAttribute('href')).toBe('/contact');
    expect(follows(a, talk)).toBe(true);
    const ghClasses = ownClasses(a);
    const talkClasses = ownClasses(talk);
    cleanup();

    renderAt('/');
    const homePanel = screen.getByRole('main').querySelector('#posterra')!;
    const homeGh = Array.from(homePanel.querySelectorAll('a')).find((x) => x.getAttribute('href') === HREF);
    if (!homeGh) throw new Error('No GitHub link in the Home Posterra panel');
    const secondary = ownClasses(homeGh);
    cleanup();
    renderAt('/contact');
    const send = within(screen.getByRole('main')).getByRole('button', { name: 'Send message' });
    const primary = ownClasses(send);
    const primaryOnly = primary.filter((c) => !secondary.includes(c));
    const secondaryOnly = secondary.filter((c) => !primary.includes(c));
    if (!primaryOnly.some((c) => ghClasses.includes(c))) {
      throw new Error(
        `GitHub link (${ghClasses.join(' ')}) is not a primary button: primary-only classes are ${primaryOnly.join(' ')}`,
      );
    }
    if (!secondaryOnly.some((c) => talkClasses.includes(c))) {
      throw new Error(
        `"Talk to us about Posterra" (${talkClasses.join(' ')}) is not a secondary button: secondary-only classes are ${secondaryOnly.join(' ')}`,
      );
    }
  });

  test('ledger screenshot beside the text at 1024px+, below it on phones', () => {
    const main = productsMain();
    const section = posterraSection(main);
    const img = section.querySelector(`img[src="${LEDGER_SRC}"]`);
    if (!img) throw new Error('No ledger screenshot in #posterra');
    expect(img.getAttribute('width')).toBe('1300');
    expect(img.getAttribute('height')).toBe('813');
    expect(img.getAttribute('alt')).toBe(LEDGER_ALT);
    const h2 = section.querySelector('h2')!;
    expect(follows(h2, img)).toBe(true);
    expectColumns('Posterra intro', lca([h2, img]), section, 2, 1024, 1024);
  });
});

describe('audience cards', () => {
  function cards(main: Element) {
    const a = h(main, 'h3', 'For builders');
    const b = h(main, 'h3', 'For IT, security and finance');
    const grid = lca([a, b]);
    const cardOf = (head: Element, other: Element) => {
      let el: Element = head;
      while (el.parentElement && el.parentElement !== grid && !el.parentElement.contains(other)) el = el.parentElement;
      return el;
    };
    return { a, b, grid, ca: cardOf(a, b), cb: cardOf(b, a) };
  }

  test('each card has its checklist with icons, in order', () => {
    const main = productsMain();
    const { a, b, ca, cb } = cards(main);
    expect(follows(a, b)).toBe(true);
    for (const [card, items] of [
      [ca, BUILDERS],
      [cb, IT],
    ] as Array<[Element, string[]]>) {
      const ul = Array.from(card.querySelectorAll('ul')).find((u) => u.querySelectorAll('li').length === 4);
      if (!ul) throw new Error(`No list of four items in card: ${norm(card.textContent).slice(0, 200)}`);
      const lis = Array.from(ul.querySelectorAll('li'));
      expect(lis.map((li) => norm(li.textContent))).toEqual(items);
      for (const li of lis) {
        const svg = li.querySelector('svg');
        expect(svg).not.toBeNull();
        expect(svg!.getAttribute('aria-hidden')).toBe('true');
      }
    }
  });

  test('checklists use the Home Posterra highlight list class', () => {
    const main = productsMain();
    const { ca } = cards(main);
    const ul = Array.from(ca.querySelectorAll('ul'))[0];
    const pc = chainClasses(ul.querySelector('li')!, ul);
    cleanup();
    renderAt('/');
    const home = screen.getByRole('main').querySelector('#posterra')!;
    const hul = Array.from(home.querySelectorAll('ul')).find((u) => u.querySelectorAll('li').length === 4);
    if (!hul) throw new Error('No highlight list on Home');
    const hc = chainClasses(hul.querySelector('li')!, hul);
    if (hc.length && !hc.some((c) => pc.includes(c))) {
      throw new Error(`Products checklist classes (${pc.join(' ')}) share none with the Home highlights (${hc.join(' ')})`);
    }
  });

  test('cards in card style, side by side on wider screens, stacked on phones', () => {
    const main = productsMain();
    const { a, b, grid, ca, cb } = cards(main);
    expect(ca).not.toBe(cb);
    const rules = cssRules(allCss());
    for (const [card, head] of [
      [ca, a],
      [cb, b],
    ] as Array<[Element, Element]>) {
      const cls = chainClasses(head, card);
      const styled = rules.some(
        (r) =>
          cls.some((c) => hasClass(r.selector, c)) &&
          (/box-shadow\s*:\s*var\(--shadow-card\)/.test(r.body) ||
            /border\s*:[^;]*1px[^;]*(var\(--color-hairline\)|#e3e8ef)/i.test(r.body)),
      );
      if (!styled) throw new Error(`Audience card (classes ${cls.join(', ')}) has no card style (shadow or hairline border)`);
    }
    expectColumns('Audience cards', grid, grid.closest('section') || main, 2, 600, 1024);
  });
});

describe("What's inside", () => {
  test('eyebrow, h2, three columns of bold-named items', () => {
    const main = productsMain();
    const h2 = h(main, 'h2', 'Build, see and govern in one platform');
    const eyebrow = Array.from(main.querySelectorAll('*')).find(
      (e) => e.children.length === 0 && norm(e.textContent).toUpperCase() === "WHAT'S INSIDE",
    );
    if (!eyebrow) throw new Error(`No "WHAT'S INSIDE" eyebrow on /products`);
    expect(follows(eyebrow, h2)).toBe(true);
    const heads = INSIDE.map(([title]) => h(main, 'h3', title));
    for (let i = 1; i < heads.length; i++) expect(follows(heads[i - 1], heads[i])).toBe(true);
    expect(follows(h2, heads[0])).toBe(true);
    INSIDE.forEach(([title, items], idx) => {
      const head = heads[idx];
      const others = heads.filter((x) => x !== head);
      let col: Element = head;
      while (col.parentElement && !others.some((o) => col.parentElement!.contains(o))) col = col.parentElement;
      const strongs = Array.from(col.querySelectorAll('strong, b'));
      expect(strongs.map((s) => norm(s.textContent))).toEqual(items.map((i) => i[0]));
      strongs.forEach((s, i) => {
        const [name, sentence] = items[i];
        let item: Element = s;
        while (item.parentElement && item !== col && !norm(item.textContent).includes(sentence)) item = item.parentElement;
        const t = norm(item.textContent);
        if (!t.includes(sentence)) throw new Error(`${title}: no sentence "${sentence}" next to "${name}"`);
        expect(t.indexOf(name)).toBeLessThan(t.indexOf(sentence));
        for (const [otherName] of items.filter((x) => x[0] !== name)) {
          if (t.includes(otherName) && item !== col) throw new Error(`${title}: item "${name}" also contains "${otherName}"`);
        }
      });
    });
  });

  test('three columns on wider screens, one on phones', () => {
    const main = productsMain();
    const heads = INSIDE.map(([title]) => h(main, 'h3', title));
    const grid = lca(heads);
    expectColumns("What's inside", grid, grid.closest('section') || main, 3, 600, 1024);
  });
});

describe('screenshot gallery', () => {
  test('h2 and two figures with captions and lazy images', () => {
    const main = productsMain();
    const h2 = h(main, 'h2', 'A look inside');
    const figs: Element[] = [];
    for (const gi of GALLERY) {
      const img = main.querySelector(`img[src="${gi.src}"]`);
      if (!img) throw new Error(`No <img src="${gi.src}"> on /products`);
      expect(img.getAttribute('width')).toBe(gi.width);
      expect(img.getAttribute('height')).toBe(gi.height);
      expect(img.getAttribute('loading')).toBe('lazy');
      expect(img.getAttribute('alt')).toBe(gi.alt);
      const fig = img.closest('figure');
      if (!fig) throw new Error(`${gi.src} is not inside a <figure>`);
      const cap = fig.querySelector('figcaption');
      expect(cap).not.toBeNull();
      expect(norm(cap!.textContent)).toBe(gi.caption);
      expect(follows(h2, fig)).toBe(true);
      figs.push(fig);
    }
    expect(figs[0]).not.toBe(figs[1]);
    expect(follows(figs[0], figs[1])).toBe(true);
  });

  test('CSS: images bordered and rounded; two columns on wider screens', () => {
    const main = productsMain();
    const imgs = GALLERY.map((gi) => main.querySelector(`img[src="${gi.src}"]`)!);
    const figs = imgs.map((i) => i.closest('figure')!);
    const grid = lca(figs);
    const section = grid.closest('section') || main;
    const rules = cssRules(allCss());
    for (const img of imgs) {
      const imgClasses = ownClasses(img);
      const ancestors = chainClasses(img.parentElement!, section);
      const body = rules
        .filter((r) =>
          r.selector.split(',').some((part) => {
            const parts = part.trim().split(/[\s>+~]+/);
            const last = parts[parts.length - 1] || '';
            if (imgClasses.some((c) => hasClass(last, c))) return true;
            return /^img(?![\w-])/.test(last) && ancestors.some((c) => hasClass(part, c));
          }),
        )
        .map((r) => r.body)
        .join(';');
      expect(body).toMatch(/border\s*:[^;]*1px[^;]*(var\(--color-hairline\)|#e3e8ef)/i);
      expect(body).toMatch(/border-radius\s*:\s*(var\(--radius-(md|lg)\)|12px|16px)/);
    }
    expectColumns('Gallery', grid, section, 2, 600, 1024);
  });

  test('screenshot files are present at their sizes', () => {
    const sizes: Array<[string, number, number]> = [
      ['posterra-ai-ledger-2026-12.png', 1300, 813],
      ['posterra-policies-2026-12.png', 1300, 813],
      ['posterra-savings-2026-12.png', 1300, 813],
    ];
    for (const [f, w, hh] of sizes) {
      const buf = fs.readFileSync(path.join(ROOT, 'public', 'images', f));
      expect(buf.slice(1, 4).toString('ascii')).toBe('PNG');
      expect([f, buf.readUInt32BE(16), buf.readUInt32BE(20)]).toEqual([f, w, hh]);
    }
  });
});

describe('Runs where you do band and closing CTA', () => {
  test('band text, mono Built on line and light surface background', () => {
    const main = productsMain();
    const h2 = h(main, 'h2', 'Runs where you do');
    const cta = h(main, 'h2', CTA_HEADING);
    const gallery = h(main, 'h2', 'A look inside');
    let band: Element = h2;
    while (
      band.parentElement &&
      band.parentElement !== main &&
      !band.parentElement.contains(cta) &&
      !band.parentElement.contains(gallery)
    ) {
      band = band.parentElement;
    }
    const p = Array.from(band.querySelectorAll('p')).find((x) => norm(x.textContent) === RUNS_TEXT);
    if (!p) throw new Error(`No paragraph "${RUNS_TEXT}" in the Runs band: ${norm(band.textContent)}`);
    const mono = leafWithText(band, BUILT_ON);
    if (!mono) throw new Error(`No "${BUILT_ON}" line in the Runs band`);
    expect(follows(p, mono)).toBe(true);
    const rules = cssRules(allCss());
    if (!isMono(mono, band, rules)) throw new Error('The Built on line in the Runs band is not in the mono font');
    const cls = chainClasses(h2, band);
    const light = rules.some(
      (r) =>
        cls.some((c) => hasClass(r.selector, c)) &&
        /background(-color)?\s*:[^;]*(var\(--color-surface-teal\)|#f2f7f7)/i.test(r.body),
    );
    if (!light) throw new Error(`Runs band (classes ${cls.join(', ')}) has no light surface background`);
  });

  test('page ends with the Systems CTA band', () => {
    const main = productsMain();
    const cta = h(main, 'h2', CTA_HEADING);
    const runs = h(main, 'h2', 'Runs where you do');
    const headings = main.querySelectorAll('h1, h2, h3, h4, h5, h6');
    expect(headings[headings.length - 1]).toBe(cta);
    const links = main.querySelectorAll('a');
    const last = links[links.length - 1];
    expect(norm(last.textContent)).toBe('Book a consultation');
    expect(last.getAttribute('href')).toBe('/contact');
    expect(follows(cta, last)).toBe(true);
    const band = bandOf(main, cta, runs);
    const pc = ownClasses(band);
    cleanup();
    renderAt('/systems');
    const smain = screen.getByRole('main');
    const scta = within(smain).getByRole('heading', { name: CTA_HEADING });
    const deliver = within(smain).getByRole('heading', { name: 'What every system ships with' });
    const sband = bandOf(smain, scta, deliver);
    const shared = pc.filter((c) => ownClasses(sband).includes(c));
    if (!shared.length) {
      throw new Error(`Products CTA band (${pc.join(' ')}) shares no class with the Systems CTA band (${ownClasses(sband).join(' ')})`);
    }
  });

  test('sections appear in order', () => {
    const main = productsMain();
    const order = [
      main.querySelector('h1')!,
      posterraSection(main),
      h(main, 'h3', 'For builders'),
      h(main, 'h2', 'Build, see and govern in one platform'),
      h(main, 'h2', 'A look inside'),
      h(main, 'h2', 'Runs where you do'),
      h(main, 'h2', CTA_HEADING),
    ];
    for (let i = 1; i < order.length; i++) expect(follows(order[i - 1], order[i])).toBe(true);
  });
});

describe('Products page site-wide rules', () => {
  test('no inline styles or scripts', () => {
    const { container } = renderAt('/products');
    const main = screen.getByRole('main');
    const h1s = main.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(norm(h1s[0].textContent)).toBe('Products');
    posterraSection(main);
    const styled = Array.from(container.querySelectorAll('[style]'));
    if (styled.length) throw new Error(`Elements with style attributes: ${styled.map((e) => e.outerHTML.slice(0, 120)).join(' | ')}`);
    expect(container.querySelectorAll('script')).toHaveLength(0);
  });

  test('no banned wording, placeholders, staff claims or employers', () => {
    const { container } = renderAt('/products');
    const text = norm(container.textContent);
    const m = text.match(/.{0,40}(example|illustrative|placeholder).{0,40}/i);
    if (m) throw new Error(`/products shows forbidden wording: "${m[0]}"`);
    for (const el of Array.from(container.querySelectorAll('[aria-label], [alt], [title], [placeholder]'))) {
      for (const attr of ['aria-label', 'alt', 'title', 'placeholder']) {
        const v = el.getAttribute(attr) || '';
        if (/example|illustrative|placeholder/i.test(v)) throw new Error(`/products: ${attr}="${v}" contains forbidden wording`);
      }
    }
    expect(text).not.toMatch(/\bfounders\b|co-founder|\bour team\b|dedicated senior team/i);
    expect(text).not.toMatch(/\b(Inc|LLC|Ltd|Corp|Corporation|GmbH)\b/);
    expect(document.title).not.toMatch(/example|illustrative/i);
  });
});

describe('Home Posterra panel', () => {
  test('has a "More about Posterra" link to /products next to the GitHub button', () => {
    renderAt('/');
    const main = screen.getByRole('main');
    const panel = main.querySelector('#posterra');
    if (!panel) throw new Error('No #posterra panel on Home');
    const more = Array.from(main.querySelectorAll('a')).filter((a) => norm(a.textContent) === 'More about Posterra');
    expect(more).toHaveLength(1);
    expect(panel.contains(more[0])).toBe(true);
    expect(more[0].getAttribute('href')).toBe('/products');
    const gh = Array.from(panel.querySelectorAll('a')).filter((a) => a.getAttribute('href') === HREF);
    expect(gh).toHaveLength(1);
  });
});

describe('docs', () => {
  test('DESIGN.md describes the Products page', () => {
    const md = fs.readFileSync(path.join(ROOT, 'DESIGN.md'), 'utf8');
    expect(md).toContain('/products');
    expect(md).toContain('Products');
  });

  test('ui_flow.json covers /products', () => {
    const txt = fs.readFileSync(path.join(ROOT, 'ui_flow.json'), 'utf8');
    JSON.parse(txt);
    expect(txt).toContain('/products');
  });
});
