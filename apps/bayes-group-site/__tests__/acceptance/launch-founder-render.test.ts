/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as path from 'path';
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import { FOUNDERS } from '../../src/content/about';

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

const CREDENTIALS = [
  'MS in Data Science, University of Wisconsin-Oshkosh',
  'Certified Agentic AI System Architect (ADaSci)',
  'Listed inventor on 35 US patents',
  'Microsoft Certified Solutions Expert: Data Management and Analytics',
  'Lean Six Sigma Green Belt',
];
const BIO1 =
  'John is an enterprise AI and data platform leader. He spent twelve years in financial technology leading machine-learning work and building a data science team, and today leads enterprise AI and data platforms in manufacturing. He is a listed inventor on 35 US patents.';
const BIO2 =
  "His master's research applied gradient boosting and graph neural networks to enterprise configuration management databases. He founded The Bayes Group to bring the same rigor to businesses of every size, and he sets the standard every engagement is held to.";

function headshots(scope: Element): HTMLImageElement[] {
  return Array.from(scope.querySelectorAll('img')).filter(
    (i) =>
      i.getAttribute('alt') === 'John Platais' ||
      /\/images\/founder-john-platais(-320)?\.jpg$/.test(i.getAttribute('src') || ''),
  ) as HTMLImageElement[];
}

function founderSection() {
  renderAt('/about');
  const main = screen.getByRole('main');
  const h2s = Array.from(main.querySelectorAll('h2')).filter((h) => norm(h.textContent) === 'Founder');
  if (h2s.length !== 1) {
    throw new Error(
      `Expected one h2 "Founder" on /about, headings: ${JSON.stringify(
        Array.from(main.querySelectorAll('h1,h2,h3')).map((h) => norm(h.textContent)),
      )}`,
    );
  }
  const h2 = h2s[0];
  const imgs = headshots(main);
  if (imgs.length === 0) throw new Error('No founder headshot (alt "John Platais" or src /images/founder-john-platais.jpg) on /about');
  let section: Element | null = h2.closest('section');
  if (!section || !section.contains(imgs[0])) {
    section = h2.parentElement;
    while (section && section !== main && !section.contains(imgs[0])) section = section.parentElement;
  }
  if (!section) throw new Error('No founder section');
  return { main, h2, section, imgs };
}

function founderCard() {
  const { main, section, imgs } = founderSection();
  const h3 = Array.from(section.querySelectorAll('h3')).find((h) => norm(h.textContent) === 'John Platais');
  if (!h3) throw new Error('No h3 "John Platais" in the founder section');
  let card: Element | null = h3.parentElement;
  while (card && card !== section && !card.contains(imgs[0])) card = card.parentElement;
  if (!card) throw new Error('No founder card');
  return { main, section, card, img: imgs[0] as HTMLImageElement };
}

function jpegSize(buf: Buffer): { width: number; height: number } {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) throw new Error('Not a JPEG file');
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) {
      i++;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 0xff) {
      i++;
      continue;
    }
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error('No JPEG size marker found');
}

function stringsIn(v: any): string[] {
  if (typeof v === 'string') return [v];
  if (Array.isArray(v)) return v.flatMap(stringsIn);
  if (v && typeof v === 'object') return Object.values(v).flatMap(stringsIn);
  return [];
}

describe('About page founder section', () => {
  test('heading reads "Founder" and no "Founders" heading exists', () => {
    const { main } = founderSection();
    const headings = Array.from(main.querySelectorAll('h1,h2,h3,h4,h5,h6')).map((h) => norm(h.textContent));
    expect(headings).not.toContain('Founders');
  });

  test('exactly one founder card', () => {
    const { section, imgs } = founderSection();
    expect(imgs).toHaveLength(1);
    const h3s = Array.from(section.querySelectorAll('h3'));
    expect(h3s).toHaveLength(1);
    expect(norm(h3s[0].textContent)).toBe('John Platais');
  });

  test('no placeholder tags, captions or notes in the founder section or About page', () => {
    const { main, section } = founderSection();
    expect(norm(section.textContent)).not.toMatch(/placeholder/i);
    const text = norm(main.textContent);
    expect(text).not.toMatch(/placeholder/i);
    expect(text).not.toContain('Photo placeholder');
    expect(text).not.toContain('Placeholder: replace with founder credentials and bio.');
    for (const el of Array.from(main.querySelectorAll('[aria-label], [alt], [title]'))) {
      for (const attr of ['aria-label', 'alt', 'title']) {
        expect(el.getAttribute(attr) || '').not.toMatch(/placeholder/i);
      }
    }
  });

  test('headshot image attributes', () => {
    const { img } = founderCard();
    expect(img.getAttribute('src')).toBe('/images/founder-john-platais.jpg');
    const srcset = img.getAttribute('srcset') || img.getAttribute('srcSet') || '';
    expect(srcset).toContain('/images/founder-john-platais-320.jpg 320w');
    expect(srcset).toContain('/images/founder-john-platais.jpg 600w');
    expect(srcset.indexOf('founder-john-platais-320.jpg')).toBeLessThan(srcset.indexOf('founder-john-platais.jpg 600w'));
    expect(img.getAttribute('width')).toBe('160');
    expect(img.getAttribute('height')).toBe('160');
    expect(img.getAttribute('alt')).toBe('John Platais');
  });

  test('headshot files exist in the repo', () => {
    const { img } = founderCard();
    const srcset = img.getAttribute('srcset') || img.getAttribute('srcSet') || '';
    const used = [img.getAttribute('src') || '', ...srcset.split(',').map((s) => s.trim().split(/\s+/)[0])].filter(Boolean);
    expect(used).toContain('/images/founder-john-platais.jpg');
    expect(used).toContain('/images/founder-john-platais-320.jpg');
    for (const u of used) {
      expect(fs.existsSync(path.join(ROOT, 'public', u.replace(/^\//, '')))).toBe(true);
    }
    const big = jpegSize(fs.readFileSync(path.join(ROOT, 'public', 'images', 'founder-john-platais.jpg')));
    expect(big).toEqual({ width: 600, height: 600 });
    const small = jpegSize(fs.readFileSync(path.join(ROOT, 'public', 'images', 'founder-john-platais-320.jpg')));
    expect(small).toEqual({ width: 320, height: 320 });
  });

  test('card shows name, role, credentials list in order and two bio paragraphs', () => {
    const { card } = founderCard();
    const text = norm(card.textContent);
    expect(text).toContain('Founder & Principal');
    const ul = Array.from(card.querySelectorAll('ul')).find((u) => u.querySelectorAll('li').length === CREDENTIALS.length);
    expect(ul).toBeTruthy();
    expect(Array.from(ul!.querySelectorAll('li')).map((li) => norm(li.textContent))).toEqual(CREDENTIALS);
    const ps = Array.from(card.querySelectorAll('p')).map((p) => norm(p.textContent));
    const i1 = ps.indexOf(norm(BIO1));
    const i2 = ps.indexOf(norm(BIO2));
    expect(i1).toBeGreaterThanOrEqual(0);
    expect(i2).toBeGreaterThan(i1);
  });

  test('bio data is exactly the two paragraphs', () => {
    const f: any = (FOUNDERS as any[])[0];
    const data = norm(stringsIn(f).join(' '));
    expect(data).toContain(norm(BIO1));
    expect(data).toContain(norm(BIO2));
    const { card } = founderCard();
    const ps = Array.from(card.querySelectorAll('p')).map((p) => norm(p.textContent));
    expect(ps.filter((p) => p === norm(BIO1))).toHaveLength(1);
    expect(ps.filter((p) => p === norm(BIO2))).toHaveLength(1);
  });

  test('no employer is named for the founder', () => {
    const f: any = (FOUNDERS as any[])[0];
    for (const k of Object.keys(f)) expect(k).not.toMatch(/employer|company|organi[sz]ation/i);
    const { card } = founderCard();
    const ps = Array.from(card.querySelectorAll('p')).map((p) => norm(p.textContent)).filter(Boolean);
    const others = ps.filter((p) => p !== norm(BIO1) && p !== norm(BIO2) && p !== 'Founder & Principal');
    for (const p of others) expect(p).not.toMatch(/\b(at|with|for)\s+[A-Z][\w&.-]+/);
  });
});

describe('founder photo CSS', () => {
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
  const css = listFiles(path.join(ROOT, 'src'))
    .filter((f) => f.endsWith('.css'))
    .map((f) => fs.readFileSync(f, 'utf8'))
    .join('\n')
    .replace(/\/\*[\s\S]*?\*\//g, '');

  function blockAt(s: string, openIdx: number): { inner: string; end: number } {
    let depth = 1;
    let i = openIdx + 1;
    while (i < s.length && depth > 0) {
      if (s[i] === '{') depth++;
      else if (s[i] === '}') depth--;
      i++;
    }
    return { inner: s.slice(openIdx + 1, i - 1), end: i };
  }
  function stripAt(s: string): string {
    let out = '';
    let i = 0;
    while (i < s.length) {
      const at = s.indexOf('@', i);
      if (at === -1) {
        out += s.slice(i);
        break;
      }
      out += s.slice(i, at);
      const open = s.indexOf('{', at);
      const semi = s.indexOf(';', at);
      if (open === -1) break;
      if (semi !== -1 && semi < open) {
        i = semi + 1;
        continue;
      }
      i = blockAt(s, open).end;
    }
    return out;
  }
  function rules(s: string) {
    const out: Array<{ selector: string; body: string }> = [];
    const re = /([^{}]+)\{([^{}]*)\}/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(s))) out.push({ selector: m[1].trim(), body: m[2] });
    return out;
  }
  function lastCompound(sel: string): string {
    const parts = sel.trim().split(/[\s>+~]+/).filter(Boolean);
    return parts[parts.length - 1] || '';
  }
  const clsRe = (c: string) => new RegExp(`\\.${escRe(c)}(?![\\w-])`);

  function photoTargets(): (sel: string) => boolean {
    const { img, main } = founderCard();
    const own = (img.getAttribute('class') || '').split(/\s+/).filter(Boolean);
    const ancestors: string[] = [];
    let el: Element | null = img.parentElement;
    while (el && el !== main) {
      ancestors.push(...(el.getAttribute('class') || '').split(/\s+/).filter(Boolean));
      el = el.parentElement;
    }
    return (sel: string) =>
      sel.split(',').some((part) => {
        const last = lastCompound(part);
        if (own.some((c) => clsRe(c).test(last))) return true;
        if (/^img(?![\w-])/.test(last) && ancestors.some((c) => clsRe(c).test(part))) return true;
        return false;
      });
  }

  test('base rule: 128px rounded square with object-fit cover', () => {
    const targets = photoTargets();
    const body = rules(stripAt(css))
      .filter((r) => targets(r.selector))
      .map((r) => r.body)
      .join(';');
    expect(body).toMatch(/object-fit\s*:\s*cover/);
    expect(body).toMatch(/border-radius\s*:\s*var\(--radius-lg\)/);
    expect(body).toMatch(/(^|[;\s])width\s*:\s*128px/);
    expect(body).toMatch(/(^|[;\s])height\s*:\s*128px/);
  });

  test('160px at min-width 768px', () => {
    const targets = photoTargets();
    const re = /@media[^{]*min-width\s*:\s*[\d.]+(px|rem|em)[^{]*\{/g;
    let m: RegExpExecArray | null;
    let body = '';
    while ((m = re.exec(css))) {
      const { inner } = blockAt(css, re.lastIndex - 1);
      body += rules(inner)
        .filter((r) => targets(r.selector))
        .map((r) => r.body)
        .join(';');
      body += ';';
    }
    expect(body).toMatch(/(^|[;\s])width\s*:\s*160px/);
    expect(body).toMatch(/(^|[;\s])height\s*:\s*160px/);
  });
});
