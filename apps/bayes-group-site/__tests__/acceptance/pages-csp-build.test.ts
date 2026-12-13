/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execSync } from 'child_process';

const ROOT = path.resolve(__dirname, '..', '..');

let tmp = '';
let buildError: Error | null = null;

beforeAll(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bayes-csp-'));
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

const CONTENT_PAGES = [
  'index.html',
  'services/index.html',
  'posterra/index.html',
  'posterra/capabilities/index.html',
  'posterra/architecture/index.html',
  'posterra/code/index.html',
  'solutions/index.html',
  'industries/index.html',
  'services/ai-finops-governance/index.html',
  'systems/index.html',
  'training/index.html',
  'engagements/index.html',
  'about/index.html',
  'contact/index.html',
];

const PAGES = [...CONTENT_PAGES, '404.html'];

function doc(rel: string): Document {
  if (buildError) throw buildError;
  const p = path.join(tmp, 'dist', rel);
  if (!fs.existsSync(p)) throw new Error(`Expected npm run build to write dist/${rel}`);
  return new DOMParser().parseFromString(fs.readFileSync(p, 'utf8'), 'text/html');
}

describe('built pages respect the Content-Security-Policy', () => {
  test.each(CONTENT_PAGES)('dist/%s has no inline scripts except exactly one JSON-LD block', (rel) => {
    const d = doc(rel);
    const inline = Array.from(d.querySelectorAll('script')).filter((s) => !s.getAttribute('src'));
    if (inline.length !== 1 || inline[0].getAttribute('type') !== 'application/ld+json') {
      throw new Error(
        `dist/${rel} should have exactly one inline script, a JSON-LD block; found: ${inline.map((s) => s.outerHTML.slice(0, 120)).join(' | ')}`,
      );
    }
  });

  test('dist/404.html has no inline scripts', () => {
    const d = doc('404.html');
    const inline = Array.from(d.querySelectorAll('script')).filter((s) => !s.getAttribute('src'));
    if (inline.length) {
      throw new Error(`dist/404.html has inline scripts: ${inline.map((s) => s.outerHTML.slice(0, 120)).join(' | ')}`);
    }
  });

  test.each(PAGES)('dist/%s has no style attributes or inline style elements', (rel) => {
    const d = doc(rel);
    const styled = Array.from(d.querySelectorAll('[style]'));
    if (styled.length) {
      throw new Error(`dist/${rel} has style attributes: ${styled.map((e) => e.outerHTML.slice(0, 120)).join(' | ')}`);
    }
    expect(d.querySelectorAll('style')).toHaveLength(0);
  });
});
