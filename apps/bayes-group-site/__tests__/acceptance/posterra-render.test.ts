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
const SHOT = '/images/posterra-ai-ledger-2026-12.png';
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

// The Home 'What we build' Posterra panel was replaced in Phase 2 by the Posterra showcase (#posterra);
// its coverage lives in home-redesign-2026.test.ts.

describe('About eyebrow', () => {
  test('the eyebrow above Founder reads Leadership', () => {
    renderAt('/about');
    const main = screen.getByRole('main');
    const h2 = Array.from(main.querySelectorAll('h2')).find((h) => norm(h.textContent) === 'Our leadership');
    if (!h2) throw new Error('No h2 "Our leadership" on /about');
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
  test('describes the Posterra showcase and the Leadership eyebrow', () => {
    const md = fs.readFileSync(path.join(ROOT, 'DESIGN.md'), 'utf8');
    expect(md).toContain('Posterra');
    expect(md).toContain('Leadership');
    expect(md).toContain('Posterra showcase');
  });
});
