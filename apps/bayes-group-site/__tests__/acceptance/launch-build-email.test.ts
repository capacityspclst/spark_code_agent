/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execSync } from 'child_process';

const { getPageMeta } = require('../../src/seo');

const ROOT = path.resolve(__dirname, '..', '..');

const HOME_D =
  'AI consulting, custom development and AI operations in Milwaukee and across the US: we build AI systems and help you track, govern and cut AI spend.';
const TRAINING_D = 'AI training for executives, managers and technical teams, fully customized to your needs and presented by trained, professional educators.';
const ABOUT_D =
  'The Bayes Group is an AI consultancy based in Milwaukee, Wisconsin: senior-led engagements, the expertise each project needs, and the values that guide our work.';

const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

function listFiles(dir: string): string[] {
  const out: string[] = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full));
    else out.push(full);
  }
  return out;
}

const TEXT_EXT = /\.(ts|tsx|js|jsx|mjs|cjs|css|html|json|md|txt|xml|svg|webmanifest)$/i;

describe('page descriptions (src/seo.ts)', () => {
  test.each([
    ['/', HOME_D],
    ['/training', TRAINING_D],
    ['/about', ABOUT_D],
  ])('%s description', (p, d) => {
    expect((getPageMeta(p) as any).description).toBe(d);
  });
});

describe('hello@thebayesgroup.com is gone from source and docs', () => {
  test('app source, public, scripts, index.html and ui_flow.json', () => {
    const files = [
      ...listFiles(path.join(ROOT, 'src')),
      ...listFiles(path.join(ROOT, 'public')),
      ...listFiles(path.join(ROOT, 'scripts')),
      path.join(ROOT, 'index.html'),
      path.join(ROOT, 'ui_flow.json'),
    ].filter((f) => fs.existsSync(f) && TEXT_EXT.test(f));
    for (const f of files) {
      if (fs.readFileSync(f, 'utf8').includes('hello@thebayesgroup.com')) {
        throw new Error(`hello@thebayesgroup.com found in ${path.relative(ROOT, f)}`);
      }
    }
  });

  test.each(['DEPLOYMENT.md', 'DESIGN.md', 'SECURITY.md'])('%s does not contain hello@', (f) => {
    const p = path.join(ROOT, f);
    if (!fs.existsSync(p)) return;
    expect(fs.readFileSync(p, 'utf8')).not.toContain('hello@thebayesgroup.com');
  });

  test.each(['DEPLOYMENT.md', 'SECURITY.md', 'DESIGN.md'])('%s gives the contact email info@thebayesgroup.com', (f) => {
    const p = path.join(ROOT, f);
    if (!fs.existsSync(p)) throw new Error(`Expected ${f} to exist`);
    expect(fs.readFileSync(p, 'utf8')).toContain('info@thebayesgroup.com');
  });
});

describe('built pages', () => {
  let tmp = '';
  let buildError: Error | null = null;

  beforeAll(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bayes-launch-'));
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

  function metaContent(d: Document, key: string): string[] {
    return Array.from(d.querySelectorAll('meta'))
      .filter((m) => m.getAttribute('name') === key || m.getAttribute('property') === key)
      .map((m) => m.getAttribute('content') || '');
  }

  test.each([
    ['index.html', HOME_D],
    ['training/index.html', TRAINING_D],
    ['about/index.html', ABOUT_D],
  ])('dist/%s meta description and og:description', (rel, d) => {
    const dd = doc(rel);
    expect(metaContent(dd, 'description')).toEqual([d]);
    expect(metaContent(dd, 'og:description')).toEqual([d]);
  });

  test('no built HTML contains hello@thebayesgroup.com, placeholder text or staff claims', () => {
    if (buildError) throw buildError;
    const html = listFiles(path.join(tmp, 'dist')).filter((f) => f.endsWith('.html'));
    expect(html.length).toBeGreaterThan(0);
    for (const f of html) {
      const raw = fs.readFileSync(f, 'utf8');
      if (raw.includes('hello@thebayesgroup.com')) throw new Error(`hello@ found in ${f}`);
      const d = new DOMParser().parseFromString(raw, 'text/html');
      const root = d.getElementById('root');
      const text = norm(root ? root.textContent : '');
      expect(text).not.toMatch(/placeholder/i);
      expect(text).not.toMatch(/co-founder|\bfounders\b|\bour team\b|dedicated senior team/i);
    }
    const all = listFiles(path.join(tmp, 'dist')).filter((f) => TEXT_EXT.test(f));
    for (const f of all) {
      if (fs.readFileSync(f, 'utf8').includes('hello@thebayesgroup.com')) throw new Error(`hello@ found in ${f}`);
    }
  });
});
