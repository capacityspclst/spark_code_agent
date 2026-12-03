/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execSync } from 'child_process';

const ROOT = path.resolve(__dirname, '..', '..');
const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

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

let tmp = '';
let buildError: Error | null = null;

beforeAll(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bayes-posterra-'));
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
    execSync('npm run build', { cwd: tmp, stdio: 'pipe', timeout: 540000 });
  } catch (e: any) {
    buildError = new Error(
      `npm run build failed:\n${String(e && e.stdout ? e.stdout : '')}\n${String(e && e.stderr ? e.stderr : e)}`,
    );
  }
}, 600000);

afterAll(() => {
  try {
    if (tmp) fs.rmSync(tmp, { recursive: true, force: true });
  } catch (e) {
    /* ignore */
  }
});

function doc(rel: string): Document {
  if (buildError) throw buildError;
  const p = path.join(tmp, 'dist', rel);
  if (!fs.existsSync(p)) throw new Error(`Expected npm run build to write dist/${rel}`);
  return new DOMParser().parseFromString(fs.readFileSync(p, 'utf8'), 'text/html');
}

// The Insight article bodies use this wording on purpose (exact texts from the task).
const ARTICLE_ALLOWED: RegExp[] = [/\bfor example\b/gi, /\bhand-picked examples\b/gi];

describe('built site', () => {
  test('dist/index.html contains the Posterra panel prerendered', () => {
    const d = doc('index.html');
    const root = d.getElementById('root')!;
    expect(root).not.toBeNull();
    const text = norm(root.textContent);
    expect(text).toContain('Systems we design, build and run');
    expect(text).toContain('The control plane for all AI use');
    const h3 = Array.from(root.querySelectorAll('h3')).find((h) => norm(h.textContent) === 'Posterra');
    expect(h3).toBeTruthy();
    const a = Array.from(root.querySelectorAll('a')).find(
      (x) => x.getAttribute('href') === 'https://github.com/capacityspclst/posterra',
    );
    if (!a) throw new Error('No GitHub link in dist/index.html');
    expect(a.getAttribute('target')).toBe('_blank');
    const panel = root.querySelector('#posterra');
    if (!panel) throw new Error('No #posterra panel in dist/index.html');
    const img = panel.querySelector('img[src="/images/posterra-ai-ledger-2026-12.png"]');
    if (!img) throw new Error('No Posterra screenshot in dist/index.html');
    expect(img.getAttribute('width')).toBe('1300');
    expect(img.getAttribute('height')).toBe('813');
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('alt')).toBe('Posterra AI ledger: every AI cost charged to a cost center');
    expect(fs.existsSync(path.join(tmp, 'dist', 'images', 'posterra-ai-ledger-2026-12.png'))).toBe(true);
  });

  test('dist/about/index.html shows the Leadership eyebrow', () => {
    const root = doc('about/index.html').getElementById('root')!;
    const text = norm(root.textContent);
    expect(text).toMatch(/leadership/i);
    expect(text).not.toMatch(/\bThe team\b/i);
  });

  test('no built page uses example/examples/illustrative in text, names, alt, title or meta (article body wording allowed)', () => {
    if (buildError) throw buildError;
    const html = listFiles(path.join(tmp, 'dist')).filter((f) => f.endsWith('.html'));
    expect(html.length).toBeGreaterThan(0);
    const bad = /example|illustrative/i;
    for (const f of html) {
      const rel = path.relative(path.join(tmp, 'dist'), f).split(path.sep).join('/');
      const isArticle = /^insights\/[^/]+\/index\.html$/.test(rel);
      const d = new DOMParser().parseFromString(fs.readFileSync(f, 'utf8'), 'text/html');
      const title = norm(d.querySelector('title') ? d.querySelector('title')!.textContent : '');
      if (bad.test(title)) throw new Error(`dist/${rel} title contains forbidden wording: ${title}`);
      for (const m of Array.from(d.querySelectorAll('meta'))) {
        const c = m.getAttribute('content') || '';
        if (bad.test(c)) throw new Error(`dist/${rel} meta content contains forbidden wording: ${c}`);
      }
      const root = d.getElementById('root');
      let text = norm(root ? root.textContent : '');
      if (isArticle) {
        for (const re of ARTICLE_ALLOWED) text = text.replace(re, ' ');
      }
      const m = text.match(/.{0,40}(example|illustrative).{0,40}/i);
      if (m) throw new Error(`dist/${rel} visible text contains forbidden wording: "${m[0]}"`);
      for (const el of Array.from(d.querySelectorAll('[aria-label], [alt], [title], [placeholder]'))) {
        for (const attr of ['aria-label', 'alt', 'title', 'placeholder']) {
          const v = el.getAttribute(attr) || '';
          if (bad.test(v)) throw new Error(`dist/${rel}: ${attr}="${v}" contains forbidden wording`);
        }
      }
    }
  });
});
