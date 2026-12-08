import { STARTER_KITS, TERMS_VERSION } from '../src/content/starterKits';

/*
 * POST /api/starter-kits/download: records who downloaded which starter kit and that they accepted the terms.
 * The kit itself is built in the visitor's browser; nothing they typed into it reaches us. Stored: email, kit,
 * terms version, the opt-in for news, and the time. Not stored: IP address, browser details, kit settings.
 * The records live in the site's own Cloudflare D1 database (binding DB); see DEPLOYMENT.md.
 */

/** The parts of the Cloudflare bindings this handler uses (kept local: no workers-types dependency). */
export type D1Like = { prepare(sql: string): { bind(...v: unknown[]): { run(): Promise<unknown> }; run(): Promise<unknown> } };
export type RateLimiterLike = { limit(o: { key: string }): Promise<{ success: boolean }> };
export type KitApiEnv = { DB?: D1Like; KIT_LIMIT?: RateLimiterLike };

export const KIT_API_PATH = '/api/starter-kits/download';
export const ALLOWED_ORIGINS = ['https://thebayesgroup.com', 'https://www.thebayesgroup.com'];
const MAX_BODY = 4096;
const KIT_IDS = new Set<string>(STARTER_KITS.map((k) => k.id));

export const SCHEMA = `CREATE TABLE IF NOT EXISTS starter_kit_downloads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  email TEXT NOT NULL,
  kit TEXT NOT NULL,
  terms_version TEXT NOT NULL,
  terms_accepted INTEGER NOT NULL,
  updates_opt_in INTEGER NOT NULL
)`;

let schemaReady = false;

function reply(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export function isValidEmail(s: unknown): s is string {
  return typeof s === 'string' && s.length <= 254 && /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/.test(s);
}

export async function handleKitDownload(req: Request, env: KitApiEnv, now = new Date()): Promise<Response> {
  if (req.method !== 'POST') return reply(405, { ok: false, error: 'method' });
  const origin = req.headers.get('Origin');
  if (!origin || !ALLOWED_ORIGINS.includes(origin)) return reply(403, { ok: false, error: 'origin' });
  if (!(req.headers.get('Content-Type') || '').toLowerCase().startsWith('application/json')) return reply(415, { ok: false, error: 'type' });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return reply(413, { ok: false, error: 'size' });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, { ok: false, error: 'json' });
  }
  if (!body || typeof body !== 'object') return reply(400, { ok: false, error: 'json' });

  // A field people never see. Bots that fill it are told "ok" and nothing is stored.
  if (typeof body.website === 'string' && body.website.trim() !== '') return reply(200, { ok: true });

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!isValidEmail(email)) return reply(400, { ok: false, error: 'email' });
  if (typeof body.kit !== 'string' || !KIT_IDS.has(body.kit)) return reply(400, { ok: false, error: 'kit' });
  if (body.accepted !== true) return reply(400, { ok: false, error: 'terms' });
  if (body.termsVersion !== TERMS_VERSION) return reply(409, { ok: false, error: 'terms-version' });

  if (env.KIT_LIMIT) {
    const key = req.headers.get('CF-Connecting-IP') || 'unknown';
    const { success } = await env.KIT_LIMIT.limit({ key });
    if (!success) return reply(429, { ok: false, error: 'rate' });
  }
  if (!env.DB) return reply(503, { ok: false, error: 'unavailable' });

  try {
    if (!schemaReady) {
      await env.DB.prepare(SCHEMA).run();
      schemaReady = true;
    }
    await env.DB.prepare(
      'INSERT INTO starter_kit_downloads (created_at, email, kit, terms_version, terms_accepted, updates_opt_in) VALUES (?, ?, ?, ?, 1, ?)',
    )
      .bind(now.toISOString(), email, body.kit, TERMS_VERSION, body.updates === true ? 1 : 0)
      .run();
  } catch {
    return reply(503, { ok: false, error: 'unavailable' });
  }
  return reply(200, { ok: true });
}

/** For tests: forget that the table was created. */
export function resetSchemaCache(): void {
  schemaReady = false;
}
