/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as path from 'path';
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import { FOOTER_LINE, COPYRIGHT, CONTACT_EMAIL } from '../../src/content/site';
import { SYSTEMS_LEAD } from '../../src/content/systems';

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

afterEach(() => cleanup());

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
  const all = [scope, ...Array.from(scope.querySelectorAll('*'))].filter((e) =>
    norm(e.textContent).includes(target),
  );
  const leaf = all.filter((e) => !Array.from(e.children).some((c) => norm(c.textContent).includes(target)));
  if (!leaf.length) throw new Error(`Text not found: ${str}`);
  return leaf[0];
}

function lca(a: Element, b: Element): Element {
  let el: Element | null = a;
  while (el && !el.contains(b)) el = el.parentElement;
  if (!el) throw new Error('No common ancestor');
  return el;
}

const follows = (a: Node, b: Node) =>
  (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;

function ownClasses(el: Element): string[] {
  return (el.getAttribute('class') || '').split(/\s+/).filter(Boolean);
}

function classesIn(el: Element): string[] {
  const set = new Set<string>();
  for (const e of [el, ...Array.from(el.querySelectorAll('*'))]) for (const c of ownClasses(e)) set.add(c);
  return Array.from(set);
}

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

function lastCompound(sel: string): string {
  const parts = sel.trim().split(/[\s>+~]+/).filter(Boolean);
  return parts[parts.length - 1] || '';
}

// True when one of the comma-separated selectors targets the class in its last compound.
function targets(selector: string, cls: string): boolean {
  const re = new RegExp(`\\.${escRe(cls)}(?![\\w-])`);
  return selector.split(',').some((s) => re.test(lastCompound(s)));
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
  let m: RegExpExecArray | null;
  while ((m = re.exec(css))) {
    const { inner } = blockAt(css, re.lastIndex - 1);
    out.push(inner);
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
      out.push(t, t); // auto-fit/auto-fill: treat as multi-column
    } else out.push(t);
  }
  return out;
}

function weight(tok: string): { n: number; unit: string } | null {
  const re = /([\d.]+)(fr|%)/g;
  let m: RegExpExecArray | null;
  let last: { n: number; unit: string } | null = null;
  while ((m = re.exec(tok))) last = { n: Number(m[1]), unit: m[2] };
  return last;
}

// ---------- 1. Footer ----------
// Phase 3 (2026-12): brand column, then a footer nav with four groups: Solutions, Services, Posterra, Company.
const GROUPS: Array<[string, Array<[string, string]>]> = [
  [
    'Solutions',
    [
      ['By problem', '/solutions'],
      ['Industries', '/industries'],
      ['Training', '/training'],
    ],
  ],
  [
    'Services',
    [
      ['Fractional AI Leadership', '/services/fractional-ai-leadership'],
      ['AI FinOps & Governance', '/services/ai-finops-governance'],
      ['Agentic AI Engineering', '/services/agentic-ai-engineering'],
      ['Posterra Implementation', '/services/posterra-implementation'],
      ['Engagements', '/engagements'],
      ['How we build', '/systems'],
    ],
  ],
  [
    'Posterra',
    [
      ['Overview', '/posterra'],
      ['Capabilities', '/posterra/capabilities'],
      ['Architecture', '/posterra/architecture'],
      ['Posterra Code', '/posterra/code'],
      ['Starter kits', '/posterra/starter-kits'],
      ['Live demo', 'https://demo.thebayesgroup.com/'],
      ['Source on GitHub', 'https://github.com/capacityspclst/posterra'],
    ],
  ],
  [
    'Company',
    [
      ['About', '/about'],
      ['Insights', '/insights'],
      ['Free tools', '/tools'],
      ['Contact', '/contact'],
      ['LinkedIn', 'https://www.linkedin.com/company/the-bayes-group/'],
      ['Privacy', '/privacy'],
    ],
  ],
];

function linkName(a: Element): string {
  const clone = a.cloneNode(true) as Element;
  clone.querySelectorAll('.visually-hidden').forEach((n) => n.remove());
  return norm(clone.textContent);
}

describe('footer: brand column and four link groups', () => {
  test.each(['/', '/contact', '/systems', '/posterra'])('footer on %s', (p) => {
    renderAt(p);
    const footer = screen.getByRole('contentinfo');
    const nav = footer.querySelector('nav[aria-label="Footer"]');
    if (!nav) throw new Error(`No footer nav on ${p}`);
    const headings = Array.from(nav.querySelectorAll('h2')).map((h) => norm(h.textContent));
    expect(headings).toEqual(GROUPS.map((g) => g[0]));

    for (const [title, links] of GROUPS) {
      const h = Array.from(nav.querySelectorAll('h2')).find((x) => norm(x.textContent) === title)!;
      const col = h.parentElement!;
      const got = Array.from(col.querySelectorAll('a')).map((a) => [linkName(a), a.getAttribute('href')]);
      expect(got).toEqual(links);
      for (const a of Array.from(col.querySelectorAll('a'))) {
        const href = a.getAttribute('href') || '';
        if (/^https?:/.test(href)) {
          expect(a.getAttribute('target')).toBe('_blank');
          expect((a.getAttribute('rel') || '').split(/\s+/)).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
          expect(norm(a.querySelector('.visually-hidden')?.textContent)).toBe('(opens in a new tab)');
        }
      }
    }

    // No label appears twice with different destinations.
    const byLabel = new Map<string, Set<string>>();
    for (const a of Array.from(footer.querySelectorAll('a'))) {
      const k = linkName(a);
      if (!byLabel.has(k)) byLabel.set(k, new Set());
      byLabel.get(k)!.add(a.getAttribute('href') || '');
    }
    for (const [k, v] of byLabel) if (v.size > 1) throw new Error(`Footer label "${k}" goes to ${[...v].join(', ')}`);

    const brand = deepest(footer, FOOTER_LINE).parentElement!;
    expect(brand.contains(nav)).toBe(false);
    expect(follows(brand, nav)).toBe(true);
    expect(norm(brand.textContent)).toContain(CONTACT_EMAIL);
    expect(brand.querySelector(`a[href="mailto:${CONTACT_EMAIL}"]`)).not.toBeNull();
    expect(brand.querySelector('svg')).not.toBeNull();
    for (const a of Array.from(footer.querySelectorAll('a'))) {
      if (!brand.contains(a) && !nav.contains(a)) throw new Error(`Footer link outside the brand column and nav on ${p}: ${a.outerHTML.slice(0, 160)}`);
    }

    const copy = deepest(footer, COPYRIGHT);
    expect(nav.contains(copy)).toBe(false);
    expect(follows(nav, copy)).toBe(true);
  });

  test('CSS: stacked by default; brand and nav side by side from the tablet breakpoint', () => {
    const css = allCss();
    for (const r of cssRules(stripAtBlocks(css))) {
      if (!targets(r.selector, 'footer-grid')) continue;
      for (const v of gtcValues(r.body)) {
        if (tracks(v).length > 1) throw new Error(`Footer grid must stack on phones: "${r.selector}" sets ${v}`);
      }
    }
    const media = /@media[^{]*min-width\s*:\s*(\d+)px[^{]*\{/g;
    let m: RegExpExecArray | null;
    let two = false;
    while ((m = media.exec(css))) {
      if (Number(m[1]) > 1024) continue;
      const inner = blockAt(css, m.index + m[0].length - 1).inner;
      for (const r of cssRules(inner)) {
        if (targets(r.selector, 'footer-grid') && gtcValues(r.body).some((v) => tracks(v).length === 2)) two = true;
      }
    }
    expect(two).toBe(true);
  });
});

// ---------- 2. Contact page header band ----------
function bandOf(main: HTMLElement, h1: Element, stop: Element): Element {
  let el: Element = h1;
  while (el.parentElement && el.parentElement !== main && !el.parentElement.contains(stop)) el = el.parentElement;
  return el;
}

function contactBand() {
  renderAt('/contact');
  const main = screen.getByRole('main');
  const h1 = within(main).getByRole('heading', { level: 1 });
  const form = main.querySelector('form');
  if (!form) throw new Error('No form on /contact');
  const band = bandOf(main, h1, form);
  return { main, h1, form, band };
}

describe('contact page header band', () => {
  test('band holds the eyebrow, h1, lead and email line, and no form', () => {
    const { main, h1, form, band } = contactBand();
    expect(norm(h1.textContent)).toBe('Book a consultation');
    expect(band).not.toBe(main);
    expect(band.contains(form)).toBe(false);
    const eyebrow = Array.from(band.querySelectorAll('.eyebrow')).find(
      (e) => norm(e.textContent).toUpperCase() === 'CONTACT',
    );
    if (!eyebrow) {
      throw new Error(`Contact band has no .eyebrow "CONTACT". Band HTML: ${band.outerHTML.slice(0, 600)}`);
    }
    expect(follows(eyebrow, h1)).toBe(true);
    const text = norm(band.textContent);
    expect(text).toContain("Tell us what you're working on and we'll reply within one business day.");
    expect(text).toContain(`Prefer email? ${CONTACT_EMAIL}`);
    const mail = Array.from(band.querySelectorAll('a')).find(
      (a) => a.getAttribute('href') === `mailto:${CONTACT_EMAIL}`,
    );
    expect(mail).toBeTruthy();
    expect(norm(mail!.textContent)).toBe(CONTACT_EMAIL);
    expect(text).not.toContain('What happens next');
  });

  test('form and What happens next follow the band', () => {
    const { main, form, band } = contactBand();
    expect(follows(band, form)).toBe(true);
    const next = deepest(main, 'What happens next');
    expect(band.contains(next)).toBe(false);
    expect(follows(band, next)).toBe(true);
    expect(main.querySelectorAll('h1')).toHaveLength(1);
  });

  test('band uses the same page-header styling as Services (shared class, motif, navy background)', () => {
    const { band } = contactBand();
    const contactClasses = ownClasses(band);
    const contactHasMotif = !!band.querySelector('svg[aria-hidden="true"]');
    const contactAll = classesIn(band);
    cleanup();

    renderAt('/services');
    const main = screen.getByRole('main');
    const h1 = within(main).getByRole('heading', { level: 1 });
    const first = main.querySelector('#enablement');
    if (!first) throw new Error('No #enablement on /services');
    const sBand = bandOf(main, h1, first);
    const servicesClasses = ownClasses(sBand);
    const shared = contactClasses.filter((c) => servicesClasses.includes(c));
    if (!shared.length) {
      throw new Error(
        `Contact header band (classes: ${contactClasses.join(' ') || 'none'}) shares no class with the Services header band (classes: ${servicesClasses.join(' ') || 'none'})`,
      );
    }
    if (sBand.querySelector('svg[aria-hidden="true"]')) expect(contactHasMotif).toBe(true);

    const rules = cssRules(allCss());
    const navy = rules.some(
      (r) =>
        contactAll.some((c) => targets(r.selector, c)) &&
        /background(-color)?\s*:[^;]*(var\(--(color|brand)-(navy|bg-dark)\)|#0b1f3a|#10182f)/i.test(r.body),
    );
    if (!navy) throw new Error(`No CSS rule gives the contact header band (classes ${contactAll.join(', ')}) a navy background`);
  });
});

// ---------- 3. Systems hero ----------
function systemsHero() {
  renderAt('/systems');
  const main = screen.getByRole('main');
  const h1 = within(main).getByRole('heading', { level: 1 });
  const first = main.querySelector('#agentic');
  if (!first) throw new Error('No #agentic on /systems');
  const hero = bandOf(main, h1, first);
  const diagrams = Array.from(hero.querySelectorAll('svg')).filter(
    (s) =>
      !(s.parentElement && s.parentElement.closest('svg')) &&
      Array.from(s.querySelectorAll('text')).some((t) => norm(t.textContent) === 'Agent orchestration'),
  );
  if (!diagrams.length) throw new Error('No architecture diagram in the Systems hero');
  const grid = lca(h1, diagrams[0]);
  return { main, h1, hero, diagrams, grid };
}

describe('systems hero puts the diagram beside the text', () => {
  test('two columns: text (h1 + lead) first, then the diagram', () => {
    const { h1, diagrams, grid } = systemsHero();
    const kids = Array.from(grid.children);
    if (kids.length !== 2) {
      throw new Error(`Systems hero grid should have exactly 2 children (text, diagram); got ${kids.length}: ${grid.outerHTML.slice(0, 400)}`);
    }
    const [textCol, diagCol] = kids;
    expect(textCol.contains(h1)).toBe(true);
    expect(norm(textCol.textContent)).toContain(norm(SYSTEMS_LEAD));
    for (const d of diagrams) {
      expect(diagCol.contains(d)).toBe(true);
      expect(textCol.contains(d)).toBe(false);
    }
    expect(norm(diagCol.textContent)).not.toContain(norm(SYSTEMS_LEAD));
    expect(follows(textCol, diagCol)).toBe(true);
  });

  test('CSS: text about 40% and diagram beside it at 1024px+, centered; stacked by default', () => {
    const { grid } = systemsHero();
    const gridClasses = ownClasses(grid);
    if (!gridClasses.length) throw new Error('Systems hero grid element has no class');
    const diagClasses = ownClasses(grid.children[1]);
    const css = allCss();
    const desktop = desktopBlocks(css)
      .flatMap((b) => cssRules(b))
      .filter((r) => gridClasses.some((c) => targets(r.selector, c)));
    const two = desktop.flatMap((r) => gtcValues(r.body)).filter((v) => tracks(v).length === 2);
    if (!two.length) {
      throw new Error(`No rule inside @media (min-width: 1024px) gives the Systems hero grid (classes ${gridClasses.join(', ')}) two grid-template-columns tracks`);
    }
    for (const v of two) {
      const [a, b] = tracks(v).map(weight);
      if (a && b && a.unit === b.unit) {
        const share = a.n / (a.n + b.n);
        if (share < 0.3 || share > 0.5) {
          throw new Error(`Systems hero text column should be about 40% wide, got grid-template-columns: ${v}`);
        }
      }
    }
    const rules = cssRules(css);
    const centered = rules.some(
      (r) =>
        (gridClasses.some((c) => targets(r.selector, c)) && /(align-items|place-items)\s*:\s*center/i.test(r.body)) ||
        (diagClasses.some((c) => targets(r.selector, c)) && /(align-self|place-self)\s*:\s*center/i.test(r.body)),
    );
    if (!centered) throw new Error('The Systems hero diagram column is not vertically centered (align-items: center)');
    for (const r of cssRules(stripAtBlocks(css))) {
      if (!gridClasses.some((c) => targets(r.selector, c))) continue;
      for (const v of gtcValues(r.body)) {
        if (tracks(v).length > 1) {
          throw new Error(`Systems hero must stack on phones, but the base rule "${r.selector}" sets grid-template-columns: ${v}`);
        }
      }
    }
  });
});
