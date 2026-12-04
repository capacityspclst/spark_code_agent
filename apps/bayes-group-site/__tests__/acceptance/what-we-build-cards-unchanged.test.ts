/**
 * @jest-environment jsdom
 */
import * as path from 'path';
import { execFileSync } from 'child_process';
import * as React from 'react';
import { render, screen, within, cleanup } from '@testing-library/react';
import { EXAMPLES } from '../../src/content/home';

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
const FILE = 'src/content/home.ts';
const OLD_NOTE = 'Illustrative example of an engagement type, not a client case study.';
const NAMES = ['Agentic document intake', 'Connected maintenance forecasting', 'Customer service copilot'];
const FIELDS = ['industry', 'name', 'challenge', 'system', 'sustained'];

const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

afterEach(() => cleanup());

function git(args: string[]): string | null {
  try {
    return execFileSync('git', args, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'], encoding: 'utf8' });
  } catch (e) {
    return null;
  }
}

// Source of src/content/home.ts from before this change (the version that still has the illustrative note).
function baselineSource(): { available: boolean; src: string | null } {
  if (git(['rev-parse', '--is-inside-work-tree']) === null) return { available: false, src: null };
  const candidates: string[] = ['HEAD'];
  const log = git(['log', '--format=%H', '-S', OLD_NOTE, '--', FILE]);
  if (log) {
    for (const c of log.split(/\s+/).filter(Boolean)) candidates.push(`${c}^`, c);
  }
  for (const rev of candidates) {
    const s = git(['show', `${rev}:./${FILE}`]);
    if (s && s.includes(OLD_NOTE)) return { available: true, src: s };
  }
  return { available: true, src: null };
}

function unescape(raw: string): string {
  return raw.replace(/\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|\r?\n|.)/g, (_m, e: string) => {
    if (e[0] === 'u') return String.fromCodePoint(parseInt(e.replace(/[u{}]/g, ''), 16));
    if (e[0] === 'x') return String.fromCharCode(parseInt(e.slice(1), 16));
    if (e === '\n' || e === '\r\n') return '';
    const map: Record<string, string> = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', v: '\v', '0': '\0' };
    return map[e] !== undefined ? map[e] : e;
  });
}

function stringLiterals(src: string): string[] {
  const out: string[] = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === '/' && src[i + 1] === '/') {
      const nl = src.indexOf('\n', i);
      i = nl === -1 ? src.length : nl + 1;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      i = end === -1 ? src.length : end + 2;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      let j = i + 1;
      let raw = '';
      while (j < src.length && src[j] !== ch) {
        if (src[j] === '\\') {
          raw += src[j] + src[j + 1];
          j += 2;
        } else {
          raw += src[j];
          j++;
        }
      }
      out.push(unescape(raw));
      i = j + 1;
      continue;
    }
    i++;
  }
  return out;
}

const EX: any[] = EXAMPLES as any[];

describe('the three What we build cards keep their texts exactly', () => {
  test.each(NAMES.map((n, i) => [n, i] as [string, number]))(
    '%s keeps industry, name, challenge, system and sustained texts exactly',
    (name, idx) => {
      const { available, src } = baselineSource();
      if (!available) {
        // eslint-disable-next-line no-console
        console.warn('git is not available; cannot compare card texts with the previous version');
        return;
      }
      if (!src) throw new Error(`Could not find the previous version of ${FILE} (with the illustrative note) in git history`);
      const lits = stringLiterals(src);
      const nameIdx = NAMES.map((n) => lits.indexOf(n));
      for (let k = 0; k < NAMES.length; k++) {
        if (nameIdx[k] === -1) throw new Error(`Previous ${FILE} has no string literal "${NAMES[k]}"`);
      }
      // Card i's fields lie between the previous card's name and the next card's name.
      const start = idx === 0 ? 0 : nameIdx[idx - 1] + 1;
      const end = idx === NAMES.length - 1 ? lits.length : nameIdx[idx + 1];
      const region = lits.slice(start, end);

      expect(EX).toHaveLength(3);
      const card = EX[idx];
      expect(card.name).toBe(name);
      for (const f of FIELDS) {
        const v = card[f];
        expect(typeof v).toBe('string');
        if (!region.includes(v)) {
          throw new Error(`Card "${name}" field ${f} changed; now: ${JSON.stringify(v)}`);
        }
      }
    },
  );

  test.each(NAMES.map((n, i) => [n, i] as [string, number]))('%s card shows its exact texts on Home', (name, idx) => {
    render(React.createElement(MemoryRouter, { initialEntries: ['/'] }, React.createElement(AppRoutes)));
    const main = screen.getByRole('main');
    const h2 = within(main).getByRole('heading', { name: 'Systems our founder has designed and delivered' });
    let section: Element = h2;
    while (section.parentElement && !NAMES.every((n) => norm(section.textContent).includes(n))) {
      section = section.parentElement;
    }
    const card = EX[idx];
    const nameEls = within(section as HTMLElement).getAllByText(name);
    let el: Element | null = nameEls[0];
    while (el && el !== section && !FIELDS.every((f) => norm(el!.textContent).includes(norm(card[f])))) {
      el = el.parentElement;
    }
    if (!el || el === section) throw new Error(`No card element for "${name}" showing all its fields`);
    for (const other of NAMES.filter((n) => n !== name)) expect(norm(el.textContent)).not.toContain(other);
  });
});
