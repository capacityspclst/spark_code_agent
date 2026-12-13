/**
 * @jest-environment jsdom
 */
// Phase 2 (brand and design system, 2026-12): the redesigned Home page, header navigation and
// site-wide rules that came with it. Section letters follow the transformation brief (A hero ... K conversion).
import * as fs from 'fs';
import * as path from 'path';
import * as React from 'react';
import { render, screen, within, cleanup, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  HERO,
  OUTCOMES,
  CAPABILITIES,
  POSTERRA,
  PAST_WORK,
  METHOD,
  COLLABORATION,
  FOUNDER,
  CLOSING,
} from '../../src/content/home';
import { HOME_TOOLS } from '../../src/content/tools';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const { MemoryRouter } = require('react-router-dom');
const { AppRoutes } = require('../../src/App');
const { HOVER_OPEN_MS, HOVER_CLOSE_MS } = require('../../src/components/Header');

const ROOT = path.resolve(__dirname, '..', '..');

function renderAt(p: string) {
  return render(React.createElement(MemoryRouter, { initialEntries: [p] }, React.createElement(AppRoutes)));
}
const norm = (s: string | null | undefined) =>
  (s || '').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
const follows = (a: Node, b: Node) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
function linkName(a: Element): string {
  const c = a.cloneNode(true) as Element;
  c.querySelectorAll('.visually-hidden').forEach((n) => n.remove());
  return norm(c.textContent);
}
function sectionOf(h: Element): HTMLElement {
  const s = h.closest('section');
  if (!s) throw new Error(`No section around "${norm(h.textContent)}"`);
  return s as HTMLElement;
}
function home() {
  renderAt('/');
  return screen.getByRole('main');
}
function h2(main: HTMLElement, name: string): HTMLElement {
  return within(main).getByRole('heading', { level: 2, name });
}
function listFiles(dir: string): string[] {
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listFiles(p));
    else out.push(p);
  }
  return out;
}

afterEach(() => cleanup());

describe('Home structure', () => {
  test('one h1, then the h2 sections in brief order', () => {
    const main = home();
    const h1s = main.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(norm(h1s[0].textContent)).toBe('AI that works. Evidence that proves it.');
    const h2s = Array.from(main.querySelectorAll('h2')).map((h) => norm(h.textContent));
    expect(h2s).toEqual([
      OUTCOMES.heading,
      CAPABILITIES.heading,
      HOME_TOOLS.heading,
      POSTERRA.name,
      PAST_WORK.heading,
      METHOD.heading,
      COLLABORATION.heading,
      FOUNDER.heading,
      'Latest insights',
      CLOSING.heading,
    ]);
  });

  test('every section is labelled by its heading', () => {
    const main = home();
    for (const s of Array.from(main.querySelectorAll('section'))) {
      const id = s.getAttribute('aria-labelledby');
      if (!id) throw new Error(`Section without aria-labelledby: ${s.outerHTML.slice(0, 120)}`);
      const h = main.querySelector(`#${id}`);
      expect(h && /^H[12]$/.test(h.tagName)).toBe(true);
      expect(s.contains(h)).toBe(true);
    }
  });

  test('heading levels never skip', () => {
    const main = home();
    let prev = 1;
    for (const h of Array.from(main.querySelectorAll('h1, h2, h3, h4, h5, h6'))) {
      const lvl = Number(h.tagName[1]);
      if (lvl > prev + 1) throw new Error(`Heading "${norm(h.textContent)}" jumps from h${prev} to h${lvl}`);
      prev = lvl;
    }
  });
});

describe('A. Hero', () => {
  test('eyebrow, value proposition and the two calls to action', () => {
    const main = home();
    const hero = sectionOf(within(main).getByRole('heading', { level: 1 }));
    expect(norm(hero.querySelector('.eyebrow')!.textContent)).toBe('Evidence. Engineering. Impact.');
    expect(norm(hero.textContent)).toContain(HERO.valueProp);
    const links = Array.from(hero.querySelectorAll('a')).map((a) => [linkName(a), a.getAttribute('href')]);
    expect(links).toEqual([
      ['Explore our services', '/services'],
      ['Discover Posterra', '/posterra'],
    ]);
  });

  test('the evidence chart is decorative and its legend and caption are real text', () => {
    const main = home();
    const hero = sectionOf(within(main).getByRole('heading', { level: 1 }));
    const chart = hero.querySelector('svg.evidence-chart');
    expect(chart).not.toBeNull();
    expect(chart!.getAttribute('aria-hidden')).toBe('true');
    const legend = Array.from(hero.querySelectorAll('.chart-legend li')).map((li) => norm(li.textContent));
    expect(legend).toEqual(HERO.legend.map((l) => l.label));
    expect(norm(hero.querySelector('figcaption')!.textContent)).toBe(HERO.chartCaption);
  });
});

describe('B. No unverifiable proof', () => {
  test('no client logos, testimonials or company-wide statistics', () => {
    const main = home();
    expect(main.querySelector('blockquote')).toBeNull();
    const text = norm(main.textContent);
    expect(text).not.toMatch(/\b(clients served|happy clients|projects delivered|trusted by)\b/i);
    expect(text).not.toMatch(/\d+\s*%\s*(faster|cheaper|savings|reduction|increase)/i);
  });
});

describe('C. Outcomes', () => {
  test('eight outcome links, each naming the service that delivers it', () => {
    const main = home();
    const s = sectionOf(h2(main, OUTCOMES.heading));
    const links = Array.from(s.querySelectorAll('a.outcome'));
    expect(links).toHaveLength(8);
    OUTCOMES.items.forEach((o, i) => {
      expect(links[i].getAttribute('href')).toBe(o.to);
      expect(norm(links[i].querySelector('.outcome__title')!.textContent)).toBe(o.title);
      expect(norm(links[i].querySelector('.outcome__service')!.textContent)).toBe(o.service);
    });
  });
});

describe('D. Capabilities', () => {
  test('four tiles, AI FinOps & Governance featured, each with a Learn more link named for its service', () => {
    const main = home();
    const s = sectionOf(h2(main, CAPABILITIES.heading));
    const tiles = Array.from(s.querySelectorAll('article.bento__tile'));
    expect(tiles.map((t) => norm(t.querySelector('h3')!.textContent))).toEqual([
      'AI FinOps & Governance',
      'Agentic AI Engineering',
      'Fractional AI Leadership',
      'Training',
    ]);
    expect(tiles[0].classList.contains('is-feature')).toBe(true);
    tiles.forEach((t, i) => {
      const c = CAPABILITIES.items[i];
      const link = within(t as HTMLElement).getByRole('link', { name: `Learn more about ${c.title}` });
      expect(link.getAttribute('href')).toBe(c.to);
      const icon = Array.from(t.querySelectorAll('svg')).find((x) => !x.closest('a'));
      expect(icon && icon.getAttribute('aria-hidden')).toBe('true');
      const tags = Array.from(t.querySelectorAll('.tag-list li')).map((li) => norm(li.textContent));
      expect(tags).toEqual(c.tags);
    });
    expect(s.querySelector('a[href="/services"]')).not.toBeNull();
  });

  test('the AI FinOps & Governance tile shows a Posterra screenshot different from the showcase', () => {
    const main = home();
    const tile = main.querySelector('.bento__tile--ai-operations')!;
    const img = tile.querySelector('img')!;
    expect(img.getAttribute('src')).toBe('/images/posterra-savings-2026-12.png');
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('alt')).toBeTruthy();
    const showcase = main.querySelector('#posterra img')!;
    expect(showcase.getAttribute('src')).not.toBe(img.getAttribute('src'));
  });
});

describe('E. Posterra showcase', () => {
  test('tag, subtitle, description and five pillars', () => {
    const main = home();
    const s = main.querySelector('section#posterra') as HTMLElement;
    expect(s).not.toBeNull();
    expect(s.classList.contains('on-dark')).toBe(true);
    expect(norm(s.querySelector('.tag')!.textContent)).toBe(POSTERRA.tag);
    const text = norm(s.textContent);
    expect(text).toContain(POSTERRA.subtitle);
    expect(text).toContain(POSTERRA.description);
    expect(text).toContain(POSTERRA.boundary);
    const pillars = Array.from(s.querySelectorAll('h4')).map((h) => norm(h.textContent));
    expect(pillars).toEqual(['Build', 'Connect', 'Observe', 'Govern', 'Optimize']);
  });

  test('demo and GitHub open in a new tab and say so; product, managed-service and implementation links follow', () => {
    const main = home();
    const s = main.querySelector('section#posterra') as HTMLElement;
    const ext = Array.from(s.querySelectorAll('a')).filter((a) => /^https?:/.test(a.getAttribute('href') || ''));
    expect(ext.map((a) => a.getAttribute('href'))).toEqual([
      'https://demo.thebayesgroup.com/',
      'https://github.com/capacityspclst/posterra',
    ]);
    for (const a of ext) {
      expect(a.getAttribute('target')).toBe('_blank');
      expect((a.getAttribute('rel') || '').split(/\s+/)).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
      expect(norm(a.querySelector('.visually-hidden')!.textContent)).toBe('(opens in a new tab)');
    }
    const more = within(s).getByRole('link', { name: 'More about Posterra' });
    const kits = within(s).getByRole('link', { name: 'Build a free starter kit' });
    const run = within(s).getByRole('link', { name: 'Have us run it for you' });
    const talk = within(s).getByRole('link', { name: 'Implementation and support' });
    expect(more.getAttribute('href')).toBe('/posterra');
    expect(kits.getAttribute('href')).toBe('/posterra/starter-kits');
    expect(run.getAttribute('href')).toBe('/engagements#managed-ai-operations');
    expect(talk.getAttribute('href')).toBe('/services/posterra-implementation');
    expect(follows(more, kits) && follows(kits, run) && follows(run, talk)).toBe(true);
  });

  test('ledger screenshot with its alt text', () => {
    const main = home();
    const img = main.querySelector('#posterra img') as HTMLImageElement;
    expect(img.getAttribute('src')).toBe(POSTERRA.image.src);
    expect(img.getAttribute('width')).toBe('1300');
    expect(img.getAttribute('height')).toBe('813');
    expect(img.getAttribute('alt')).toBe(POSTERRA.image.alt);
  });
});

describe('F. Past work', () => {
  test('three real systems, attributed to the company, organizations not named', () => {
    const main = home();
    // John, 2026-12-05: "systems we have delivered", not the founder's.
    expect(PAST_WORK.heading).toBe('Systems we have delivered');
    const s = sectionOf(h2(main, PAST_WORK.heading));
    const text = norm(s.textContent);
    expect(text).toContain(PAST_WORK.intro);
    expect(text).not.toMatch(/our founder|John Platais/i);
    expect(text).not.toMatch(/\b(example|examples|illustrative|hypothetical)\b/i);
    const names = Array.from(s.querySelectorAll('h3')).map((h) => norm(h.textContent));
    expect(names).toEqual(PAST_WORK.items.map((i) => i.name));
    for (const it of PAST_WORK.items) {
      expect(text).toContain(it.challenge);
      expect(text).toContain(it.system);
      expect(text).toContain(it.sustained);
    }
    expect(text).not.toMatch(/\b(Inc|LLC|Ltd|Corp|Corporation|GmbH)\b/);
  });
});

describe('G. Method', () => {
  test('six ordered steps, the loop note and what runs through every stage', () => {
    const main = home();
    const s = sectionOf(h2(main, METHOD.heading));
    const ol = s.querySelector('ol.method')!;
    expect(Array.from(ol.querySelectorAll('h3')).map((h) => norm(h.textContent))).toEqual(
      METHOD.steps.map((x) => x.title),
    );
    const text = norm(s.textContent);
    expect(text).toContain(METHOD.loopNote);
    for (const e of METHOD.everyStage) expect(text).toContain(e);
  });
});

describe('H-K. Collaboration, founder, insights and closing', () => {
  test('collaboration lists what people and AI each bring', () => {
    const main = home();
    const s = sectionOf(h2(main, COLLABORATION.heading));
    const text = norm(s.textContent);
    for (const i of [...COLLABORATION.people.items, ...COLLABORATION.ai.items]) expect(text).toContain(i);
  });

  test('no credibility strip and no staffing mechanics on Home (John, 2026-12-07)', () => {
    const main = home();
    expect(main.querySelector('.credibility')).toBeNull();
    expect(norm(main.textContent)).not.toMatch(/subcontract|one contract|1 contract/i);
  });

  test('founder: photo with srcset, role and a link to About', () => {
    const main = home();
    const s = sectionOf(h2(main, FOUNDER.heading));
    const img = s.querySelector('img')!;
    expect(img.getAttribute('alt')).toBe('John Platais');
    const srcset = s.querySelector('source')?.getAttribute('srcset') || img.getAttribute('srcset') || '';
    expect(srcset).toMatch(/320w/);
    expect(srcset).toMatch(/600w/);
    expect(norm(s.textContent)).toContain(FOUNDER.role);
    expect(norm(s.textContent)).not.toMatch(/today leads/i);
    expect(s.querySelector('a[href="/about"]')).not.toBeNull();
  });

  test('three latest insights and a link to all of them', () => {
    const main = home();
    const s = sectionOf(h2(main, 'Latest insights'));
    expect(s.querySelectorAll('.article-card')).toHaveLength(3);
    expect(within(s).getByRole('link', { name: 'All insights' }).getAttribute('href')).toBe('/insights');
  });

  test('closing: consultation first, then the three other paths', () => {
    const main = home();
    const s = sectionOf(h2(main, CLOSING.heading));
    const links = Array.from(s.querySelectorAll('a')).map((a) => [linkName(a), a.getAttribute('href')]);
    expect(links).toEqual([
      ['Book a consultation', '/contact'],
      ['Try the Posterra demo', 'https://demo.thebayesgroup.com/'],
      ['Start from your problem', '/solutions'],
      ['See training', '/training'],
    ]);
    const demo = Array.from(s.querySelectorAll('a')).find((a) => a.getAttribute('target') === '_blank')!;
    expect((demo.getAttribute('rel') || '').split(/\s+/)).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
  });
});

describe('header navigation', () => {
  test('Services opens a disclosure submenu; Escape closes it and returns focus', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const toggle = within(nav).getByRole('button', { name: 'Services pages' });
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    const menu = document.getElementById(toggle.getAttribute('aria-controls')!)!;
    expect(menu.hidden).toBe(true);
    await user.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(menu.hidden).toBe(false);
    expect(within(menu).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual([
      '/services',
      '/services/fractional-ai-leadership',
      '/services/ai-finops-governance',
      '/services/agentic-ai-engineering',
      '/services/posterra-implementation',
      '/engagements',
      '/systems',
    ]);
    // Each submenu link is named by its label and described by its one-line description.
    const first = within(menu).getAllByRole('link')[1];
    expect(first.getAttribute('aria-label')).toBe('Fractional AI Leadership');
    expect(document.getElementById(first.getAttribute('aria-describedby')!)).not.toBeNull();
    menu.querySelector('a')!.focus();
    await user.keyboard('{Escape}');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(menu.hidden).toBe(true);
    expect(document.activeElement).toBe(toggle);
  });

  describe('with a mouse, the menus open on hover', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());
    const setup = () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      renderAt('/');
      const nav = screen.getByRole('navigation', { name: 'Main' });
      const item = (label: string) => within(nav).getByRole('button', { name: `${label} pages` });
      return { user, nav, item, wrap: (label: string) => item(label).closest('.nav-item') as HTMLElement };
    };
    const wait = (ms: number) => act(() => void jest.advanceTimersByTime(ms));

    test('after a short rest, and closes shortly after the pointer leaves', async () => {
      const { user, item, wrap } = setup();
      await user.hover(wrap('Services'));
      expect(item('Services').getAttribute('aria-expanded')).toBe('false');
      await wait(HOVER_OPEN_MS);
      expect(item('Services').getAttribute('aria-expanded')).toBe('true');
      // Moving into the menu keeps it open.
      const menu = document.getElementById(item('Services').getAttribute('aria-controls')!)!;
      await user.hover(within(menu).getAllByRole('link')[1]);
      await wait(HOVER_CLOSE_MS * 2);
      expect(item('Services').getAttribute('aria-expanded')).toBe('true');
      await user.unhover(wrap('Services'));
      expect(item('Services').getAttribute('aria-expanded')).toBe('true');
      await wait(HOVER_CLOSE_MS);
      expect(item('Services').getAttribute('aria-expanded')).toBe('false');
    });

    test('passing over a section without resting opens nothing', async () => {
      const { user, item, wrap } = setup();
      await user.hover(wrap('Services'));
      await wait(HOVER_OPEN_MS / 2);
      await user.unhover(wrap('Services'));
      await wait(HOVER_OPEN_MS * 2);
      expect(item('Services').getAttribute('aria-expanded')).toBe('false');
    });

    test('a click on the chevron of a hovered menu keeps it open after the pointer leaves', async () => {
      const { user, item, wrap } = setup();
      await user.hover(wrap('Services'));
      await wait(HOVER_OPEN_MS);
      await user.click(item('Services'));
      expect(item('Services').getAttribute('aria-expanded')).toBe('true');
      await user.unhover(wrap('Services'));
      await wait(HOVER_CLOSE_MS * 2);
      expect(item('Services').getAttribute('aria-expanded')).toBe('true');
    });

    test('opening one menu closes the other', async () => {
      const { user, item, wrap } = setup();
      await user.click(item('Services'));
      expect(item('Services').getAttribute('aria-expanded')).toBe('true');
      await user.hover(wrap('Posterra'));
      await wait(HOVER_OPEN_MS);
      expect(item('Posterra').getAttribute('aria-expanded')).toBe('true');
      expect(item('Services').getAttribute('aria-expanded')).toBe('false');
    });

    test('touch does not open on hover (a tap on the chevron still does)', async () => {
      const { item, wrap } = setup();
      fireEvent.pointerOver(wrap('Services'), { pointerType: 'touch' });
      fireEvent.pointerEnter(wrap('Services'), { pointerType: 'touch' });
      await wait(HOVER_OPEN_MS * 2);
      expect(item('Services').getAttribute('aria-expanded')).toBe('false');
    });
  });

  test('a click outside closes the submenu', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const toggle = within(nav).getByRole('button', { name: 'Services pages' });
    await user.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    fireEvent.mouseDown(screen.getByRole('main'));
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });

  test('the Services section is marked active on its pages, Posterra on /posterra', () => {
    for (const [p, active] of [
      ['/engagements', 'Services'],
      ['/systems', 'Services'],
      ['/posterra', 'Posterra'],
      ['/training', 'Training'],
    ]) {
      renderAt(p);
      const nav = screen.getByRole('navigation', { name: 'Main' });
      const marked = Array.from(nav.querySelectorAll('a.nav-link[data-active="true"]')).map((a) => norm(a.textContent));
      expect(marked).toEqual([active]);
      cleanup();
    }
  });

  test('phone menu: sections, nested pages and the consultation button; Escape closes it', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const btn = within(screen.getByRole('banner')).getByRole('button', { name: /menu/i });
    await user.click(btn);
    const panel = document.getElementById(btn.getAttribute('aria-controls')!)!;
    const subs = Array.from(panel.querySelectorAll('.nav-mobile__sub')).map((u) =>
      Array.from(u.querySelectorAll('a')).map((a) => norm(a.textContent)),
    );
    expect(subs).toEqual([
      ['Industries'],
      ['Fractional AI Leadership', 'AI FinOps & Governance', 'Agentic AI Engineering', 'Posterra Implementation', 'Engagements', 'How we build'],
      ['Capabilities', 'Architecture and deployment', 'Posterra Code', 'Starter kits', 'Implementation and support'],
      ['Skill builder', 'Starter kits', 'Posterra Code'],
    ]);
    expect(within(panel).getByRole('link', { name: 'Book a consultation' }).getAttribute('href')).toBe('/contact');
    await user.keyboard('{Escape}');
    expect(btn.getAttribute('aria-expanded')).toBe('false');
    expect(document.getElementById('mobile-nav')).toBeNull();
    expect(document.activeElement).toBe(btn);
  });
});

describe('site-wide rules from the redesign', () => {
  test('the generated stock photos and the Photo component are gone', () => {
    const imgs = fs.readdirSync(path.join(ROOT, 'public', 'images'));
    for (const f of imgs) {
      expect(f).toMatch(/^(founder-john-platais(-320)?\.jpg|og-(card|skill-builder|starter-kits)\.png|posterra-[\w-]+-2026-12\.png)$/);
    }
    expect(fs.existsSync(path.join(ROOT, 'src', 'components', 'Photo.tsx'))).toBe(false);
  });

  test('no React style props anywhere in src (the CSP has no unsafe-inline)', () => {
    for (const f of listFiles(path.join(ROOT, 'src')).filter((x) => x.endsWith('.tsx'))) {
      if (/\sstyle=\{/.test(fs.readFileSync(f, 'utf8'))) throw new Error(`${path.relative(ROOT, f)} uses a style prop`);
    }
  });

  test.each(['/', '/services', '/posterra', '/training', '/about', '/contact', '/engagements', '/systems'])(
    '%s renders no inline style attributes and every new-tab link is rel noopener',
    (p) => {
      const { container } = renderAt(p);
      expect(container.querySelectorAll('[style]')).toHaveLength(0);
      for (const a of Array.from(container.querySelectorAll('a[target="_blank"]'))) {
        expect((a.getAttribute('rel') || '').split(/\s+/)).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
      }
    },
  );

  test('Inter is self-hosted and preloaded; no font is fetched from another origin', () => {
    const css = fs.readFileSync(path.join(ROOT, 'src', 'styles', 'theme.css'), 'utf8');
    expect(css).toMatch(/@font-face\s*\{[^}]*font-family:\s*'Inter'[^}]*url\(['"]?\/fonts\/inter-latin-wght\.woff2/);
    expect(fs.existsSync(path.join(ROOT, 'public', 'fonts', 'inter-latin-wght.woff2'))).toBe(true);
    expect(fs.existsSync(path.join(ROOT, 'public', 'fonts', 'Inter-OFL.txt'))).toBe(true);
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    expect(html).toMatch(/<link rel="preload" href="\/fonts\/inter-latin-wght\.woff2" as="font" type="font\/woff2" crossorigin>/);
    expect(css).not.toMatch(/fonts\.googleapis|fonts\.gstatic/);
  });

  test('reduced motion switches the animations off', () => {
    const css = fs.readFileSync(path.join(ROOT, 'src', 'styles', 'global.css'), 'utf8');
    const i = css.indexOf('@media (prefers-reduced-motion: reduce)');
    expect(i).toBeGreaterThan(-1);
    expect(css.slice(i, i + 800)).toMatch(/animation\s*:\s*none/);
  });
});
