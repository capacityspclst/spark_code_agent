import * as fs from 'fs';
import * as path from 'path';

const ROOT = path.resolve(__dirname, '..', '..');

function blocks(): Array<{ path: string; lines: string[] }> {
  const txt = fs.readFileSync(path.join(ROOT, 'public', '_headers'), 'utf8');
  const out: Array<{ path: string; lines: string[] }> = [];
  for (const line of txt.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (/^\S/.test(line)) out.push({ path: line.trim(), lines: [] });
    else if (out.length) out[out.length - 1].lines.push(line.trim());
  }
  return out;
}

describe('public/_headers cache rules', () => {
  test.each(['/images/*', '/favicon.ico', '/favicon.svg', '/apple-touch-icon.png', '/icon-192.png'])(
    '%s is cached for a week',
    (p) => {
      const found = blocks().filter((b) => b.path === p);
      if (!found.length) throw new Error(`public/_headers has no block for ${p}`);
      const lines = found.flatMap((b) => b.lines);
      expect(lines).toContain('Cache-Control: public, max-age=604800');
    },
  );

  test('the /assets/* rule stays', () => {
    const found = blocks().filter((b) => b.path === '/assets/*');
    expect(found.length).toBeGreaterThan(0);
    expect(found.flatMap((b) => b.lines).some((l) => /^Cache-Control:/i.test(l))).toBe(true);
  });
});
