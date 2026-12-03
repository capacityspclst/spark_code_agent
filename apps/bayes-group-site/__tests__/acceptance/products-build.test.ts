/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execSync } from 'child_process';

const ROOT = path.resolve(__dirname, '..', '..');
const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

const TITLE = 'Posterra: Open-Source AI Control Plane | The Bayes Group';
const DESCRIPTION =
  'Posterra by The Bayes Group: the open-source control plane for all AI use. Build AI agents without code, and see, price and govern every AI call, in one Helm chart.';

let tmp = '';
let buildError: Error | null = null;

beforeAll(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bayes-products-'));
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

describe('dist/products/index.html', () => {
  test('title, description, og:description and canonical', () => {
    const d = doc('products/index.html');
    const titles = d.querySelectorAll('title');
    expect(titles).toHaveLength(1);
    expect(norm(titles[0].textContent)).toBe(TITLE);
    expect(metaContent(d, 'description')).toEqual([DESCRIPTION]);
    expect(metaContent(d, 'og:description')).toEqual([DESCRIPTION]);
    const canon = Array.from(d.querySelectorAll('link')).filter((l) =>
      (l.getAttribute('rel') || '').split(/\s+/).includes('canonical'),
    );
    expect(canon).toHaveLength(1);
    expect(canon[0].getAttribute('href')).toBe('https://thebayesgroup.com/products');
  });

  test('full prerendered page', () => {
    const d = doc('products/index.html');
    const root = d.getElementById('root');
    if (!root) throw new Error('No #root in dist/products/index.html');
    expect(root.querySelector('header')).not.toBeNull();
    expect(root.querySelectorAll('main')).toHaveLength(1);
    expect(root.querySelector('footer')).not.toBeNull();
    const h1s = root.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(norm(h1s[0].textContent)).toBe('Products');
    expect(root.querySelector('section#posterra')).not.toBeNull();
    const text = norm(root.textContent);
    expect(text).toContain('Build, see and govern in one platform');
    expect(text).toContain('Runs where you do');
    expect(d.querySelectorAll('script[type="module"]').length).toBeGreaterThan(0);
  });

  test.each(['products/index.html', 'index.html'])(
    'dist/%s has no inline scripts (other than one JSON-LD block) or style attributes',
    (rel) => {
      const d = doc(rel);
      const inline = Array.from(d.querySelectorAll('script')).filter((s) => !s.getAttribute('src'));
      if (inline.length !== 1 || inline[0].getAttribute('type') !== 'application/ld+json') {
        throw new Error(
          `dist/${rel} should have exactly one inline script, a JSON-LD block; found: ${inline.map((s) => s.outerHTML.slice(0, 120)).join(' | ')}`,
        );
      }
      const styled = Array.from(d.querySelectorAll('[style]'));
      if (styled.length) throw new Error(`dist/${rel} has style attributes: ${styled.map((e) => e.outerHTML.slice(0, 120)).join(' | ')}`);
    },
  );

  test('dist/index.html links More about Posterra to /products', () => {
    const root = doc('index.html').getElementById('root')!;
    const a = Array.from(root.querySelectorAll('a')).filter((x) => norm(x.textContent) === 'More about Posterra');
    expect(a).toHaveLength(1);
    expect(a[0].getAttribute('href')).toBe('/products');
  });

  test('screenshots are copied to dist/images', () => {
    if (buildError) throw buildError;
    for (const f of ['posterra-ai-ledger-2026-12.png', 'posterra-policies-2026-12.png', 'posterra-savings-2026-12.png']) {
      expect([f, fs.existsSync(path.join(tmp, 'dist', 'images', f))]).toEqual([f, true]);
    }
  });

  test('sitemap lists /products', () => {
    expect(raw('sitemap.xml')).toMatch(/<loc>\s*https:\/\/thebayesgroup\.com\/products\s*<\/loc>/);
  });
});
