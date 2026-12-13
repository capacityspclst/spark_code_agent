/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execSync } from 'child_process';
import { ARTICLES } from '../../src/content/insights';

const ROOT = path.resolve(__dirname, '..', '..');
const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();
const ARTS: any[] = ARTICLES as any[];

let tmp = '';
let buildError: Error | null = null;

beforeAll(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bayes-seo-'));
  const skip = new Set(['node_modules', 'dist', '.git', 'coverage']);
  for (const entry of fs.readdirSync(ROOT)) {
    if (skip.has(entry)) continue;
    (fs as any).cpSync(path.join(ROOT, entry), path.join(tmp, entry), { recursive: true });
  }
  fs.symlinkSync(
    path.join(ROOT, 'node_modules'),
    path.join(tmp, 'node_modules'),
    process.platform === 'win32' ? 'junction' : 'dir',
  );
  try {
    execSync('npm run build', { cwd: tmp, stdio: 'pipe', timeout: 600000 });
  } catch (e: any) {
    buildError = new Error(
      `npm run build failed:\n${String(e && e.stdout ? e.stdout : '')}\n${String(e && e.stderr ? e.stderr : e)}`,
    );
  }
}, 660000);

afterAll(() => {
  try {
    if (tmp) fs.rmSync(tmp, { recursive: true, force: true });
  } catch (e) {
    /* ignore */
  }
});

function raw(rel: string): string {
  if (buildError) throw buildError;
  const p = path.join(tmp, 'dist', rel);
  if (!fs.existsSync(p)) throw new Error(`Expected npm run build to write dist/${rel}`);
  return fs.readFileSync(p, 'utf8');
}
function doc(rel: string): Document {
  return new DOMParser().parseFromString(raw(rel), 'text/html');
}
function metaContent(d: Document, key: string): string[] {
  return Array.from(d.querySelectorAll('meta'))
    .filter((m) => m.getAttribute('name') === key || m.getAttribute('property') === key)
    .map((m) => m.getAttribute('content') || '');
}
function canonical(d: Document): string[] {
  return Array.from(d.querySelectorAll('link'))
    .filter((l) => (l.getAttribute('rel') || '').split(/\s+/).includes('canonical'))
    .map((l) => l.getAttribute('href') || '');
}

const INSIGHTS_D =
  'What independent research says about AI returns, shadow AI, security, regulation and AI spend, plus practical articles on measuring ROI, controlling AI spend and writing an AI policy.';

const PAGE_FILES = [
  'index.html',
  'services/index.html',
  'posterra/index.html',
  'posterra/capabilities/index.html',
  'posterra/architecture/index.html',
  'posterra/code/index.html',
  'systems/index.html',
  'training/index.html',
  'engagements/index.html',
  'about/index.html',
  'contact/index.html',
  'insights/index.html',
  ...ARTS.map((a) => `insights/${a.slug}/index.html`),
];

describe('prerendered Insights pages', () => {
  test('dist/insights/index.html', () => {
    const d = doc('insights/index.html');
    expect(norm(d.querySelector('title')!.textContent)).toBe('AI Insights for Business Leaders | The Bayes Group');
    expect(metaContent(d, 'description')).toEqual([INSIGHTS_D]);
    expect(metaContent(d, 'og:description')).toEqual([INSIGHTS_D]);
    expect(canonical(d)).toEqual(['https://thebayesgroup.com/insights']);
    expect(metaContent(d, 'og:url')).toEqual(['https://thebayesgroup.com/insights']);
    const root = d.getElementById('root')!;
    expect(norm(root.querySelector('h1')!.textContent)).toBe('Insights');
  });

  test.each(ARTS.map((a) => [a.slug]))('dist/insights/%s/index.html', (slug) => {
    const a = ARTS.find((x) => x.slug === slug);
    const d = doc(`insights/${slug}/index.html`);
    const titles = d.querySelectorAll('title');
    expect(titles).toHaveLength(1);
    expect(norm(titles[0].textContent)).toBe(`${a.title} | The Bayes Group`);
    expect(metaContent(d, 'description')).toEqual([a.description]);
    expect(metaContent(d, 'og:description')).toEqual([a.description]);
    expect(canonical(d)).toEqual([`https://thebayesgroup.com/insights/${slug}`]);
    expect(metaContent(d, 'og:url')).toEqual([`https://thebayesgroup.com/insights/${slug}`]);
    expect(metaContent(d, 'og:type')).toEqual(['article']);
    const root = d.getElementById('root')!;
    const h1s = root.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(norm(h1s[0].textContent)).toBe(a.title);
  });

  test('dist/404.html keeps its title, has noindex and no canonical', () => {
    const d = doc('404.html');
    expect(norm(d.querySelector('title')!.textContent)).toBe('Page not found | The Bayes Group');
    expect(canonical(d)).toEqual([]);
    expect(metaContent(d, 'robots')).toEqual(['noindex']);
    expect(d.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(0);
  });
});

describe('inline scripts and style attributes in built pages', () => {
  test.each(PAGE_FILES)('dist/%s has exactly one JSON-LD block and no other inline script', (rel) => {
    const d = doc(rel);
    const inline = Array.from(d.querySelectorAll('script')).filter((s) => !s.getAttribute('src'));
    if (inline.length !== 1 || inline[0].getAttribute('type') !== 'application/ld+json') {
      throw new Error(`dist/${rel} inline scripts: ${inline.map((s) => s.outerHTML.slice(0, 120)).join(' | ')}`);
    }
    expect(d.head.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(1);
    expect(d.querySelectorAll('[style]')).toHaveLength(0);
  });

  test('dist/404.html has no inline scripts or style attributes', () => {
    const d = doc('404.html');
    expect(Array.from(d.querySelectorAll('script')).filter((s) => !s.getAttribute('src'))).toHaveLength(0);
    expect(d.querySelectorAll('[style]')).toHaveLength(0);
  });
});

describe('generated sitemap', () => {
  function entries(): Array<{ loc: string; lastmod: string | null }> {
    const xml = raw('sitemap.xml');
    expect(xml).toMatch(/<urlset[^>]*xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/);
    const out: Array<{ loc: string; lastmod: string | null }> = [];
    const re = /<url>([\s\S]*?)<\/url>/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(xml))) {
      const loc = (m[1].match(/<loc>\s*([^<]+?)\s*<\/loc>/) || [])[1];
      const lm = m[1].match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/);
      out.push({ loc, lastmod: lm ? lm[1] : null });
    }
    return out;
  }

  test('public/sitemap.xml is deleted', () => {
    expect(fs.existsSync(path.join(ROOT, 'public', 'sitemap.xml'))).toBe(false);
  });

  test('lists every prerendered page without trailing slashes, and not 404', () => {
    const locs = entries().map((e) => e.loc).sort();
    expect(locs).toEqual(
      [
        'https://thebayesgroup.com/',
        'https://thebayesgroup.com/services',
        'https://thebayesgroup.com/posterra',
        'https://thebayesgroup.com/posterra/capabilities',
        'https://thebayesgroup.com/posterra/architecture',
        'https://thebayesgroup.com/posterra/code',
        'https://thebayesgroup.com/posterra/starter-kits',
        'https://thebayesgroup.com/privacy',
        'https://thebayesgroup.com/tools',
        'https://thebayesgroup.com/tools/skill-builder',
        'https://thebayesgroup.com/systems',
        'https://thebayesgroup.com/training',
        'https://thebayesgroup.com/engagements',
        'https://thebayesgroup.com/about',
        'https://thebayesgroup.com/contact',
        'https://thebayesgroup.com/insights',
        'https://thebayesgroup.com/solutions',
        'https://thebayesgroup.com/industries',
        'https://thebayesgroup.com/services/fractional-ai-leadership',
        'https://thebayesgroup.com/services/ai-finops-governance',
        'https://thebayesgroup.com/services/agentic-ai-engineering',
        'https://thebayesgroup.com/services/posterra-implementation',
        ...ARTS.map((a) => `https://thebayesgroup.com/insights/${a.slug}`),
      ].sort(),
    );
    expect(raw('sitemap.xml')).not.toMatch(/404/);
  });

  test('lastmod on articles and /insights only', () => {
    const newest = ARTS.map((a) => a.date).sort().reverse()[0];
    for (const e of entries()) {
      const art = ARTS.find((a) => e.loc === `https://thebayesgroup.com/insights/${a.slug}`);
      if (art) expect([e.loc, e.lastmod]).toEqual([e.loc, art.date]);
      else if (e.loc === 'https://thebayesgroup.com/insights') expect([e.loc, e.lastmod]).toEqual([e.loc, newest]);
      else expect([e.loc, e.lastmod]).toEqual([e.loc, null]);
    }
    expect(newest).toBe('2026-12-08');
  });
});
