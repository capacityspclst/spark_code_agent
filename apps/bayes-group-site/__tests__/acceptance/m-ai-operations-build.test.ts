/**
 * @jest-environment jsdom
 */
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execSync } from 'child_process';

const ROOT = path.resolve(__dirname, '..', '..');
const norm = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

const VALUE_PROP =
  'We build custom AI systems for small and medium-sized businesses, and we help you see, control and cut the cost of all the AI you already use. A senior data scientist leads every engagement.';
const LEAD = 'Four ways we help, from first strategy and custom systems to running all the AI you already use.';
const INTRO =
  'See, control and cut what your organization spends on AI. We find every AI tool, agent and API key in use, put an owner and a budget on each, and keep sensitive data out of prompts. We run it on Posterra, our open-source control plane, or on the tools you already have.';
const HOME_D =
  'AI consulting, custom development and AI operations in Milwaukee and across the US: we build AI systems and help you track, govern and cut AI spend.';
const SERVICES_D =
  'AI enablement, team training, custom AI development and AI operations that deliver measurable results for your business.';
const OLD = ['posterra-ai-ledger', 'posterra-policies', 'posterra-savings'].map((n) => `${n}${'.png'}`);
const NEW = ['posterra-ai-ledger-2026-12.png', 'posterra-policies-2026-12.png', 'posterra-savings-2026-12.png'];

let tmp = '';
let buildError: Error | null = null;

beforeAll(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bayes-aiops-'));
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

describe('prerendered AI Operations texts', () => {
  test('dist/index.html', () => {
    const d = doc('index.html');
    const root = d.getElementById('root')!;
    const text = norm(root.textContent);
    expect(text).toContain(VALUE_PROP);
    expect(text).toContain('Four ways we help');
    expect(text).toContain('AI Operations');
    expect(text).toContain('Have us run it for you');
    const learn = Array.from(root.querySelectorAll('a')).filter((a) => a.getAttribute('href') === '/services#ai-operations');
    expect(learn.length).toBeGreaterThanOrEqual(2);
    expect(metaContent(d, 'description')).toEqual([HOME_D]);
    expect(metaContent(d, 'og:description')).toEqual([HOME_D]);
    expect(norm(d.querySelector('title')!.textContent)).toBe('Milwaukee AI Consulting & Custom AI Development | The Bayes Group');
    const ld = d.querySelector('script[type="application/ld+json"]');
    expect(ld).not.toBeNull();
    const org = JSON.parse(ld!.textContent || '{}')['@graph'].find(
      (n: any) => n['@id'] === 'https://thebayesgroup.com/#organization',
    );
    expect(org.knowsAbout.slice(-2)).toEqual(['AI operations', 'AI cost management']);
    expect(d.querySelectorAll('[style]')).toHaveLength(0);
  });

  test('dist/services/index.html', () => {
    const d = doc('services/index.html');
    const root = d.getElementById('root')!;
    const text = norm(root.textContent);
    expect(text).toContain(LEAD);
    const section = root.querySelector('#ai-operations');
    if (!section) throw new Error('No #ai-operations in dist/services/index.html');
    expect(norm(section.textContent)).toContain(INTRO);
    const img = section.querySelector('img[src="/images/posterra-ai-ledger-2026-12.png"]');
    expect(img).not.toBeNull();
    expect(img!.getAttribute('width')).toBe('1300');
    expect(img!.getAttribute('height')).toBe('813');
    expect(metaContent(d, 'description')).toEqual([SERVICES_D]);
    expect(metaContent(d, 'og:description')).toEqual([SERVICES_D]);
    expect(norm(d.querySelector('title')!.textContent)).toBe('AI Consulting Services | The Bayes Group');
    expect(d.querySelectorAll('[style]')).toHaveLength(0);
  });

  test('dist/images has the new screenshots and not the old ones', () => {
    if (buildError) throw buildError;
    for (const f of NEW) expect([f, fs.existsSync(path.join(tmp, 'dist', 'images', f))]).toEqual([f, true]);
    for (const f of OLD) expect([f, fs.existsSync(path.join(tmp, 'dist', 'images', f))]).toEqual([f, false]);
  });
});
