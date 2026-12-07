// Checks that every source cited on /insights/research still answers (Phase 5, brief: "ensure cited links work").
// Reads the href values from src/content/research.ts; exits 1 if any link fails. Run: node scripts/check-research-links.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(root, 'src', 'content', 'research.ts'), 'utf8');
const urls = [...new Set([...src.matchAll(/href:\s*'(https:\/\/[^']+)'/g)].map((m) => m[1]))];
if (urls.length === 0) {
  console.error('No research links found in src/content/research.ts');
  process.exit(1);
}

let failed = 0;
for (const url of urls) {
  let status = 'error';
  try {
    const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(30000) });
    status = res.status;
    await res.body?.cancel();
  } catch (e) {
    status = `error: ${e.cause?.code || e.name}`;
  }
  const ok = typeof status === 'number' && status < 400;
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${status} ${url}`);
}
console.log(`${urls.length - failed}/${urls.length} research links answer.`);
process.exit(failed ? 1 : 0);
