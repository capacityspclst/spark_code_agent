/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as path from 'path';
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import { POSTERRA, EXAMPLES } from '../../src/content/home';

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
const escRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const follows = (a: Node, b: Node) =>
  (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;

afterEach(() => cleanup());

const TEXT =
  'Build AI agents without code, and see, price and govern every AI call an organization makes. Posterra combines a locked-down agent builder, one AI gateway for local and cloud models, and a control plane for policy, cost, inventory and compliance, on open source in a single Helm chart that runs on a laptop, an NVIDIA DGX Spark or Azure Kubernetes Service.';
const HIGHLIGHTS = [
  'Policies block or redact sensitive data before a model sees the prompt',
  'One ledger of every AI cost, charged back to cost centers',
  'Shadow-tests cheaper or local models on real calls before switching',
  'Evidence packs for the EU AI Act, ISO/IEC 42001 and NIST AI RMF',
];
const BUILT_ON = 'Built on Langflow, LiteLLM, Open Policy Agent, Keycloak, OpenTelemetry and Kubernetes';
const HREF = 'https://github.com/capacityspclst/posterra';
const ALT = 'Posterra AI ledger: every AI cost charged to a cost center';
const HEADING = 'Systems we design, build and run';
const EX: any[] = EXAMPLES as any[];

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
function desktopBlocks(css: string): string[] {
  const out: string[] = [];
  const re = /@media[^{]*min-width\s*:\s*(1024px|64rem|64em)[^{]*\{/g;
  while (re.exec(css)) out.push(blockAt(css, re.lastIndex - 1).inner);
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
    if (/font-family\s*:[^;]*mono/i.test(e.getAttribute('style') || '')) return true;
    const cls = (e.getAttribute('class') || '').split(/\s+/).filter(Boolean);
    if (cls.some((c) => rules.some((r) => hasClass(r.selector, c) && MONO_RE.test(r.body)))) return true;
    if (e === stop) break;
    e = e.parentElement;
  }
  return false;
}
const ownClasses = (el: Element) => (el.getAttribute('class') || '').split(/\s+/).filter(Boolean);

// ---------- DOM helpers ----------
function whatWeBuild() {
  renderAt('/');
  const main = screen.getByRole('main');
  const h2 = within(main).getByRole('heading', { name: HEADING });
  const regions = screen.getAllByRole('region', { name: 'What we build' }).filter((r) => r.contains(h2));
  if (regions.length !== 1) {
    throw new Error(
      `Expected one region labeled "What we build" containing the h2 "${HEADING}", found ${regions.length}`,
    );
  }
  const section = regions[0];
  const h3 = within(section).getByRole('heading', { level: 3, name: 'Posterra' });
  const img = section.querySelector('img[src="/images/posterra-ai-ledger.png"]') as HTMLImageElement | null;
  if (!img) throw new Error('No <img src="/images/posterra-ai-ledger.png"> in the What we build section');
  let panel: Element = h3;
  while (
    panel.parentElement &&
    panel.parentElement !== section &&
    !panel.parentElement.contains(h2) &&
    !EX.some((x) => norm(panel.parentElement!.textContent).includes(x.name))
  ) {
    panel = panel.parentElement;
  }
  return { main, section, h2, h3, img, panel };
}

describe('POSTERRA content (src/content/home.ts)', () => {
  test('exact texts', () => {
    const p: any = POSTERRA;
    expect(p.tag).toBe('Open source');
    expect(p.name).toBe('Posterra');
    expect(p.subtitle).toBe('The control plane for all AI use');
    expect(p.description).toBe(TEXT);
    expect(p.highlights).toEqual(HIGHLIGHTS);
    expect(p.builtOn).toBe(BUILT_ON);
    expect(p.link).toEqual({ label: 'View Posterra on GitHub', href: HREF });
    expect(p.image).toEqual({ src: '/images/posterra-ai-ledger.png', width: 1300, height: 1000, alt: ALT });
  });
});

describe('Home What we build section', () => {
  test('eyebrow WHAT WE BUILD, then the h2, inside the region', () => {
    const { section, h2 } = whatWeBuild();
    const eyebrow = Array.from(section.querySelectorAll('*')).find(
      (e) => norm(e.textContent).toUpperCase() === 'WHAT WE BUILD' && e.children.length === 0,
    );
    if (!eyebrow) throw new Error(`No eyebrow "WHAT WE BUILD" in the section: ${norm(section.textContent).slice(0, 300)}`);
    expect(follows(eyebrow, h2)).toBe(true);
    expect(h2.tagName).toBe('H2');
    expect(norm(section.textContent)).not.toMatch(/example|illustrative/i);
    expect(screen.queryAllByRole('region', { name: 'Examples' })).toHaveLength(0);
  });

  test('Posterra panel sits between the heading and the three cards', () => {
    const { section, h2, panel, img } = whatWeBuild();
    expect(panel).not.toBe(section);
    expect(panel.contains(img)).toBe(true);
    expect(follows(h2, panel)).toBe(true);
    for (const ex of EX) {
      expect(norm(panel.textContent)).not.toContain(ex.name);
      const nameEls = within(section).getAllByText(ex.name);
      expect(nameEls.some((n) => follows(panel, n))).toBe(true);
    }
  });

  test('panel texts: tag, name, subtitle, text, highlights', () => {
    const { panel, h3 } = whatWeBuild();
    const all = Array.from(panel.querySelectorAll('*'));
    const tag = all.find((e) => norm(e.textContent) === 'Open source');
    if (!tag) throw new Error('No "Open source" tag in the Posterra panel');
    expect(follows(tag, h3) || tag.contains(h3) === false).toBe(true);
    const sub = all.find((e) => norm(e.textContent) === 'The control plane for all AI use');
    if (!sub) throw new Error('No subtitle element "The control plane for all AI use" in the Posterra panel');
    expect(norm(panel.textContent)).toContain(TEXT);
    const ul = Array.from(panel.querySelectorAll('ul')).find((u) => u.querySelectorAll('li').length === 4);
    if (!ul) throw new Error('No list of four highlights in the Posterra panel');
    expect(Array.from(ul.querySelectorAll('li')).map((li) => norm(li.textContent))).toEqual(HIGHLIGHTS);
  });

  test('Built on line in the mono font', () => {
    const { panel } = whatWeBuild();
    const el = Array.from(panel.querySelectorAll('*')).find((e) => norm(e.textContent) === BUILT_ON);
    if (!el) throw new Error(`No element with the text "${BUILT_ON}" in the Posterra panel`);
    if (!isMono(el, panel, cssRules(allCss()))) throw new Error('The Built on line is not set in the mono font');
  });

  test('GitHub link: href, new tab, rel, accessible name, secondary button style', () => {
    const { main, panel } = whatWeBuild();
    const links = within(panel as HTMLElement).getAllByRole('link', {
      name: /^View Posterra on GitHub.*opens in a new tab/i,
    });
    expect(links).toHaveLength(1);
    const a = links[0];
    expect(a.getAttribute('href')).toBe(HREF);
    expect(a.getAttribute('target')).toBe('_blank');
    const rel = (a.getAttribute('rel') || '').split(/\s+/);
    expect(rel).toContain('noopener');
    expect(rel).toContain('noreferrer');
    expect(norm(a.textContent)).toMatch(/^View Posterra on GitHub/);
    const hero = Array.from(main.querySelectorAll('a')).find((x) => norm(x.textContent) === 'See how we build');
    if (!hero) throw new Error('No "See how we build" link on Home');
    const shared = ownClasses(a).filter((c) => ownClasses(hero).includes(c));
    if (!shared.length) {
      throw new Error(
        `GitHub link classes (${ownClasses(a).join(' ')}) share no button class with "See how we build" (${ownClasses(hero).join(' ')})`,
      );
    }
  });

  test('screenshot attributes', () => {
    const { img } = whatWeBuild();
    expect(img.getAttribute('width')).toBe('1300');
    expect(img.getAttribute('height')).toBe('1000');
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('alt')).toBe(ALT);
  });

  test('screenshot file is unchanged at 1300x1000', () => {
    const buf = fs.readFileSync(path.join(ROOT, 'public', 'images', 'posterra-ai-ledger.png'));
    expect(buf.slice(1, 4).toString('ascii')).toBe('PNG');
    expect(buf.readUInt32BE(16)).toBe(1300);
    expect(buf.readUInt32BE(20)).toBe(1000);
  });

  test('CSS: panel in card style, image border and radius', () => {
    const { panel, img } = whatWeBuild();
    const rules = cssRules(allCss());
    const panelClasses: string[] = [];
    let el: Element | null = img.parentElement;
    const chain: Element[] = [];
    while (el) {
      chain.push(el);
      if (el === panel) break;
      el = el.parentElement;
    }
    for (const c of chain) panelClasses.push(...ownClasses(c));
    const pc = ownClasses(panel);
    if (!pc.length) throw new Error('The Posterra panel element has no class');
    const panelBody = rules.filter((r) => pc.some((c) => hasClass(r.selector, c))).map((r) => r.body).join(';');
    expect(panelBody).toMatch(/box-shadow\s*:\s*var\(--shadow-card\)/);
    expect(panelBody).toMatch(/border\s*:[^;]*1px[^;]*(var\(--color-hairline\)|#e3e8ef)/i);
    expect(panelBody).toMatch(/background(-color)?\s*:[^;]*(var\(--color-white\)|#fff\b|#ffffff|white)/i);

    const imgClasses = ownClasses(img);
    const imgBody = rules
      .filter((r) =>
        r.selector.split(',').some((part) => {
          const parts = part.trim().split(/[\s>+~]+/);
          const last = parts[parts.length - 1] || '';
          if (imgClasses.some((c) => hasClass(last, c))) return true;
          return /^img(?![\w-])/.test(last) && panelClasses.some((c) => hasClass(part, c));
        }),
      )
      .map((r) => r.body)
      .join(';');
    expect(imgBody).toMatch(/border\s*:[^;]*1px[^;]*(var\(--color-hairline\)|#e3e8ef)/i);
    expect(imgBody).toMatch(/border-radius\s*:\s*(var\(--radius-(md|lg)\)|12px|16px)/);
  });

  test('CSS: two columns at 1024px and wider, one column by default', () => {
    const { panel, h3, img } = whatWeBuild();
    let grid: Element | null = h3;
    while (grid && !grid.contains(img)) grid = grid.parentElement;
    if (!grid) throw new Error('No common ancestor of the Posterra name and screenshot');
    const candidates: string[] = [];
    let el: Element | null = grid;
    while (el) {
      candidates.push(...ownClasses(el));
      if (el === panel) break;
      el = el.parentElement;
    }
    const css = allCss();
    const desktop = desktopBlocks(css)
      .flatMap((b) => cssRules(b))
      .filter((r) => candidates.some((c) => hasClass(r.selector, c)));
    const ok = desktop.some(
      (r) => gtcValues(r.body).some((v) => tracks(v).length === 2) || /flex-direction\s*:\s*row/i.test(r.body),
    );
    if (!ok) {
      throw new Error(
        `No rule inside @media (min-width: 1024px) gives the Posterra panel (classes ${candidates.join(', ')}) two columns`,
      );
    }
    for (const r of cssRules(stripAtBlocks(css))) {
      if (!candidates.some((c) => hasClass(r.selector, c))) continue;
      for (const v of gtcValues(r.body)) {
        if (tracks(v).length > 1) {
          throw new Error(`Posterra panel must be one column on phones, but "${r.selector}" sets grid-template-columns: ${v}`);
        }
      }
    }
    expect(follows(h3, img)).toBe(true);
  });
});

describe('About eyebrow', () => {
  test('the eyebrow above Founder reads Leadership', () => {
    renderAt('/about');
    const main = screen.getByRole('main');
    const h2 = Array.from(main.querySelectorAll('h2')).find((h) => norm(h.textContent) === 'Founder');
    if (!h2) throw new Error('No h2 "Founder" on /about');
    const lead = Array.from(main.querySelectorAll('*')).filter(
      (e) => e.children.length === 0 && norm(e.textContent).toLowerCase() === 'leadership',
    );
    if (!lead.length) throw new Error('No "Leadership" eyebrow on /about');
    expect(lead.some((e) => follows(e, h2))).toBe(true);
    expect(norm(main.textContent)).not.toMatch(/\bThe team\b/i);
  });
});

describe.each(['/', '/services', '/systems', '/training', '/engagements', '/about', '/contact', '/no-such-page'])(
  'no example/illustrative wording on %s',
  (p) => {
    test('text and accessible attributes', () => {
      const { container } = renderAt(p);
      const text = norm(container.textContent);
      const m = text.match(/.{0,40}(example|illustrative).{0,40}/i);
      if (m) throw new Error(`${p} shows forbidden wording: "${m[0]}"`);
      for (const el of Array.from(container.querySelectorAll('[aria-label], [alt], [title], [placeholder]'))) {
        for (const attr of ['aria-label', 'alt', 'title', 'placeholder']) {
          const v = el.getAttribute(attr) || '';
          if (/example|illustrative/i.test(v)) throw new Error(`${p}: ${attr}="${v}" contains forbidden wording`);
        }
      }
      expect(document.title).not.toMatch(/example|illustrative/i);
    });
  },
);

describe('DESIGN.md', () => {
  test('describes the Posterra panel and the Leadership eyebrow', () => {
    const md = fs.readFileSync(path.join(ROOT, 'DESIGN.md'), 'utf8');
    expect(md).toContain('Posterra');
    expect(md).toContain('Leadership');
    expect(md).toContain('What we build');
  });
});
