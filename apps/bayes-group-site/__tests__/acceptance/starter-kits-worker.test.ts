/**
 * @jest-environment node
 */
// The Worker behind the starter kit downloads: POST /api/starter-kits/download, and the wrangler config for it.
import * as fs from 'fs';
import * as path from 'path';
import { TERMS_VERSION } from '../../src/content/starterKits';
import { handleKitDownload, resetSchemaCache, SCHEMA, KIT_API_PATH, type KitApiEnv } from '../../worker/starterKitApi';
import worker from '../../worker/index';

type Run = { sql: string; values: unknown[] };

function fakeDb(fail = false) {
  const runs: Run[] = [];
  const db = {
    prepare(sql: string) {
      const stmt = {
        values: [] as unknown[],
        bind(...v: unknown[]) {
          stmt.values = v;
          return stmt;
        },
        async run() {
          if (fail) throw new Error('D1 down');
          runs.push({ sql, values: stmt.values });
          return {};
        },
      };
      return stmt;
    },
  };
  return { db, runs };
}

const GOOD = { email: ' Dana@Lakeside.Test ', kit: 'faq-assistant', accepted: true, termsVersion: TERMS_VERSION, updates: true, website: '' };

function req(body: unknown, init: { method?: string; origin?: string | null; type?: string; raw?: string } = {}) {
  const headers: Record<string, string> = { 'Content-Type': init.type ?? 'application/json', 'CF-Connecting-IP': '203.0.113.9' };
  if (init.origin !== null) headers.Origin = init.origin ?? 'https://thebayesgroup.com';
  return new Request(`https://thebayesgroup.com${KIT_API_PATH}`, {
    method: init.method ?? 'POST',
    headers,
    body: (init.method ?? 'POST') === 'GET' ? undefined : init.raw ?? JSON.stringify(body),
  });
}

beforeEach(() => resetSchemaCache());

describe('POST /api/starter-kits/download', () => {
  test('records the email, kit, terms version, opt-in and time, and nothing else', async () => {
    const { db, runs } = fakeDb();
    const env: KitApiEnv = { DB: db, KIT_LIMIT: { limit: async () => ({ success: true }) } };
    const res = await handleKitDownload(req(GOOD), env, new Date('2026-12-08T15:00:00Z'));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(res.headers.get('Cache-Control')).toBe('no-store');
    expect(runs[0].sql).toBe(SCHEMA);
    expect(runs[1].values).toEqual(['2026-12-08T15:00:00.000Z', 'dana@lakeside.test', 'faq-assistant', TERMS_VERSION, 1]);
    expect(JSON.stringify(runs)).not.toContain('203.0.113.9');
    // The table is created once per Worker instance.
    await handleKitDownload(req(GOOD), env);
    expect(runs.filter((r) => r.sql === SCHEMA)).toHaveLength(1);
  });

  test.each([
    ['a GET', req(GOOD, { method: 'GET' }), 405, 'method'],
    ['no Origin', req(GOOD, { origin: null }), 403, 'origin'],
    ['another site', req(GOOD, { origin: 'https://evil.test' }), 403, 'origin'],
    ['a form post', req(GOOD, { type: 'application/x-www-form-urlencoded' }), 415, 'type'],
    ['a huge body', req(null, { raw: JSON.stringify({ ...GOOD, pad: 'x'.repeat(5000) }) }), 413, 'size'],
    ['broken JSON', req(null, { raw: '{"email":' }), 400, 'json'],
    ['a bad email', req({ ...GOOD, email: 'not-an-email' }), 400, 'email'],
    ['an unknown kit', req({ ...GOOD, kit: 'crypto-miner' }), 400, 'kit'],
    ['terms not accepted', req({ ...GOOD, accepted: 'yes' }), 400, 'terms'],
    ['old terms', req({ ...GOOD, termsVersion: '2020-01-01' }), 409, 'terms-version'],
  ])('refuses %s', async (_name, request, status, error) => {
    const { db, runs } = fakeDb();
    const res = await handleKitDownload(request, { DB: db });
    expect(res.status).toBe(status);
    expect(await res.json()).toEqual({ ok: false, error });
    expect(runs).toHaveLength(0);
  });

  test('tells bots that fill the hidden field "ok" and stores nothing', async () => {
    const { db, runs } = fakeDb();
    const res = await handleKitDownload(req({ ...GOOD, website: 'http://spam.test' }), { DB: db });
    expect(res.status).toBe(200);
    expect(runs).toHaveLength(0);
  });

  test('rate-limits by address, and fails closed without a database', async () => {
    const { db, runs } = fakeDb();
    const keys: string[] = [];
    const limited = await handleKitDownload(req(GOOD), { DB: db, KIT_LIMIT: { limit: async ({ key }) => (keys.push(key), { success: false }) } });
    expect(limited.status).toBe(429);
    expect(keys).toEqual(['203.0.113.9']);
    expect(runs).toHaveLength(0);
    expect((await handleKitDownload(req(GOOD), {})).status).toBe(503);
    expect((await handleKitDownload(req(GOOD), { DB: fakeDb(true).db })).status).toBe(503);
  });
});

describe('the Worker', () => {
  const assets = { fetch: jest.fn(async () => new Response('static')) };

  test('answers only /api; everything else is a static file', async () => {
    const { db } = fakeDb();
    const env = { ASSETS: assets, DB: db };
    expect((await worker.fetch(req(GOOD), env)).status).toBe(200);
    const other = await worker.fetch(new Request('https://thebayesgroup.com/api/other'), env);
    expect(other.status).toBe(404);
    expect(await (await worker.fetch(new Request('https://thebayesgroup.com/services'), env)).text()).toBe('static');
  });
});

describe('wrangler.jsonc', () => {
  const raw = fs.readFileSync(path.join(__dirname, '../../wrangler.jsonc'), 'utf8');
  const cfg = JSON.parse(raw.replace(/^\s*\/\/.*$/gm, ''));

  test('runs the Worker for /api/* only, keeps the static site settings, and binds the database and rate limit', () => {
    expect(cfg.main).toBe('worker/index.ts');
    expect(cfg.assets).toMatchObject({ directory: './dist', binding: 'ASSETS', run_worker_first: ['/api/*'], not_found_handling: '404-page', html_handling: 'drop-trailing-slash' });
    expect(cfg.workers_dev).toBe(false);
    expect(cfg.preview_urls).toBe(false);
    expect(cfg.d1_databases).toEqual([expect.objectContaining({ binding: 'DB', database_name: 'bayes-site' })]);
    expect(cfg.ratelimits).toEqual([{ name: 'KIT_LIMIT', namespace_id: '1001', simple: { limit: 5, period: 60 } }]);
  });

  test('has the real D1 database id (create it first: see DEPLOYMENT.md, "Worker API")', () => {
    expect(cfg.d1_databases[0].database_id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  });
});
