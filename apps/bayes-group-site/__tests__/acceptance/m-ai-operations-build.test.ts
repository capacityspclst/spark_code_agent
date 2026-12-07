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
  'The Bayes Group designs, builds and operates intelligent systems that turn AI potential into measurable business value, for growing businesses and enterprise teams alike.';
const LEAD =
  'Four service lines, from senior AI leadership to engineering and to running the AI you already use. Start with any of them; they are built to connect.';
const SHORT = 'See, control and cut what you spend on AI, with the policies and owners to keep it that way.';
const HOME_D =
  'AI consulting, custom development and AI operations in Milwaukee and across the US: we build AI systems and help you track, govern and cut AI spend.';
const SERVICES_D =
  'Fractional AI leadership, AI FinOps and governance, agentic AI engineering and Posterra implementation, plus AI training for your teams.';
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

describe('prerendered AI FinOps & Governance texts', () => {
  test('dist/index.html', () => {
    const d = doc('index.html');
    const root = d.getElementById('root')!;
    const text = norm(root.textContent);
    expect(text).toContain(VALUE_PROP);
    expect(text).toContain('Four ways we help');
    expect(text).toContain('AI FinOps & Governance');
    expect(text).toContain('Have us run it for you');
    const learn = Array.from(root.querySelectorAll('a')).filter((a) => a.getAttribute('href') === '/services/ai-finops-governance');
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
    // The old #ai-operations anchor still lands on the AI FinOps & Governance card.
    const alias = root.querySelector('#ai-operations');
    if (!alias) throw new Error('No #ai-operations in dist/services/index.html');
    const card = alias.closest('#ai-finops-governance');
    expect(card).not.toBeNull();
    expect(norm(card!.textContent)).toContain(SHORT);
    expect(metaContent(d, 'description')).toEqual([SERVICES_D]);
    expect(metaContent(d, 'og:description')).toEqual([SERVICES_D]);
    expect(norm(d.querySelector('title')!.textContent)).toBe('AI Consulting Services | The Bayes Group');
    expect(d.querySelectorAll('[style]')).toHaveLength(0);
  });

  test('dist/services/ai-finops-governance/index.html', () => {
    const d = doc('services/ai-finops-governance/index.html');
    const root = d.getElementById('root')!;
    expect(norm(root.querySelector('h1')!.textContent)).toBe('AI FinOps & Governance');
    const img = root.querySelector('img[src="/images/posterra-ai-ledger-2026-12.png"]');
    expect(img).not.toBeNull();
    expect(img!.getAttribute('width')).toBe('1300');
    expect(img!.getAttribute('height')).toBe('813');
    expect(norm(d.querySelector('title')!.textContent)).toBe('AI FinOps and AI Governance Services | The Bayes Group');
    expect(d.querySelectorAll('[style]')).toHaveLength(0);
  });

  test('dist/images has the new screenshots and not the old ones', () => {
    if (buildError) throw buildError;
    for (const f of NEW) expect([f, fs.existsSync(path.join(tmp, 'dist', 'images', f))]).toEqual([f, true]);
    for (const f of OLD) expect([f, fs.existsSync(path.join(tmp, 'dist', 'images', f))]).toEqual([f, false]);
  });
});
