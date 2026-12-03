import * as fs from 'fs';
import * as path from 'path';

const ROOT = path.resolve(__dirname, '..', '..');

// Old screenshot names, built from parts so this file does not contain them.
const OLD = ['posterra-ai-ledger', 'posterra-policies', 'posterra-savings'].map((n) => `${n}${'.png'}`);
const NEW = ['posterra-ai-ledger-2026-12.png', 'posterra-policies-2026-12.png', 'posterra-savings-2026-12.png'];
const TEXT_EXT = /\.(ts|tsx|js|jsx|mjs|cjs|css|html|json|md|txt|xml|svg|webmanifest|jsonc)$/i;

function listFiles(dir: string): string[] {
  const out: string[] = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full));
    else out.push(full);
  }
  return out;
}

describe('Posterra screenshots', () => {
  test.each(NEW)('public/images/%s is a 1300x813 PNG', (f) => {
    const p = path.join(ROOT, 'public', 'images', f);
    if (!fs.existsSync(p)) throw new Error(`Missing public/images/${f}`);
    const buf = fs.readFileSync(p);
    expect(buf.slice(1, 4).toString('ascii')).toBe('PNG');
    expect([f, buf.readUInt32BE(16), buf.readUInt32BE(20)]).toEqual([f, 1300, 813]);
  });

  test.each(OLD)('old screenshot public/images/%s is deleted', (f) => {
    expect([f, fs.existsSync(path.join(ROOT, 'public', 'images', f))]).toEqual([f, false]);
  });

  test('no source, test, public file or doc references the old screenshots', () => {
    const files = [
      ...listFiles(path.join(ROOT, 'src')),
      ...listFiles(path.join(ROOT, 'scripts')),
      ...listFiles(path.join(ROOT, 'public')),
      ...listFiles(path.join(ROOT, '__tests__')),
      path.join(ROOT, 'DESIGN.md'),
      path.join(ROOT, 'DEPLOYMENT.md'),
      path.join(ROOT, 'ui_flow.json'),
      path.join(ROOT, 'index.html'),
    ].filter((f) => fs.existsSync(f) && TEXT_EXT.test(f));
    const hits: string[] = [];
    for (const f of files) {
      const txt = fs.readFileSync(f, 'utf8');
      for (const o of OLD) if (txt.includes(o)) hits.push(`${path.relative(ROOT, f)}: ${o}`);
    }
    if (hits.length) throw new Error(`Old screenshot names are still referenced:\n${hits.join('\n')}`);
  });
});

describe('docs', () => {
  test('DESIGN.md describes AI Operations', () => {
    const md = fs.readFileSync(path.join(ROOT, 'DESIGN.md'), 'utf8');
    expect(md).toContain('AI Operations');
  });

  test('ui_flow.json is valid JSON', () => {
    JSON.parse(fs.readFileSync(path.join(ROOT, 'ui_flow.json'), 'utf8'));
  });
});
