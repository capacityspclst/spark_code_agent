import { STARTER_KITS, TERMS_VERSION } from '../src/content/starterKits';
import { SKILL_TARGETS, SKILL_TERMS_VERSION } from '../src/content/skillBuilder';

/*
 * The free tools' download records. Both tools build their files in the visitor's browser; nothing typed into them
 * reaches us. Each POST records only the email, which kit or AI tool was chosen, the terms version, the opt-in for
 * news and the time. Not stored: IP address, browser details, anything the visitor typed into the tool.
 *   POST /api/starter-kits/download   table starter_kit_downloads   (field "kit")
 *   POST /api/skill-builder/download  table skill_builder_downloads (field "tool")
 * The records live in the site's own Cloudflare D1 database (binding DB); see DEPLOYMENT.md.
 */

/** The parts of the Cloudflare bindings this handler uses (kept local: no workers-types dependency). */
export type D1Like = { prepare(sql: string): { bind(...v: unknown[]): { run(): Promise<unknown> }; run(): Promise<unknown> } };
export type RateLimiterLike = { limit(o: { key: string }): Promise<{ success: boolean }> };
export type KitApiEnv = { DB?: D1Like; KIT_LIMIT?: RateLimiterLike };

export const KIT_API_PATH = '/api/starter-kits/download';
export const SKILL_API_PATH = '/api/skill-builder/download';
export const ALLOWED_ORIGINS = ['https://thebayesgroup.com', 'https://www.thebayesgroup.com'];
const MAX_BODY = 4096;

/** One free tool's download record: where it is stored, which field names the choice, and the accepted values. */
type Product = { table: string; field: 'kit' | 'tool'; column: string; allowed: Set<string>; termsVersion: string; schema: string };

const schemaFor = (table: string, column: string) => `CREATE TABLE IF NOT EXISTS ${table} (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  email TEXT NOT NULL,
  ${column} TEXT NOT NULL,
  terms_version TEXT NOT NULL,
  terms_accepted INTEGER NOT NULL,
  updates_opt_in INTEGER NOT NULL
)`;

export const SCHEMA = schemaFor('starter_kit_downloads', 'kit');
export const SKILL_SCHEMA = schemaFor('skill_builder_downloads', 'tool');

const KITS: Product = { table: 'starter_kit_downloads', field: 'kit', column: 'kit', allowed: new Set(STARTER_KITS.map((k) => k.id)), termsVersion: TERMS_VERSION, schema: SCHEMA };
const SKILLS: Product = { table: 'skill_builder_downloads', field: 'tool', column: 'tool', allowed: new Set(SKILL_TARGETS.map((t) => t.id)), termsVersion: SKILL_TERMS_VERSION, schema: SKILL_SCHEMA };

const schemaReady = new Set<string>();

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

export function handleKitDownload(req: Request, env: KitApiEnv, now = new Date()): Promise<Response> {
  return handleDownload(KITS, req, env, now);
}

export function handleSkillDownload(req: Request, env: KitApiEnv, now = new Date()): Promise<Response> {
  return handleDownload(SKILLS, req, env, now);
}

async function handleDownload(product: Product, req: Request, env: KitApiEnv, now: Date): Promise<Response> {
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
  const choice = body[product.field];
  if (typeof choice !== 'string' || !product.allowed.has(choice)) return reply(400, { ok: false, error: product.field });
  if (body.accepted !== true) return reply(400, { ok: false, error: 'terms' });
  if (body.termsVersion !== product.termsVersion) return reply(409, { ok: false, error: 'terms-version' });

  if (env.KIT_LIMIT) {
    const key = req.headers.get('CF-Connecting-IP') || 'unknown';
    const { success } = await env.KIT_LIMIT.limit({ key });
    if (!success) return reply(429, { ok: false, error: 'rate' });
  }
  if (!env.DB) return reply(503, { ok: false, error: 'unavailable' });

  try {
    if (!schemaReady.has(product.table)) {
      await env.DB.prepare(product.schema).run();
      schemaReady.add(product.table);
    }
    // Table and column names come from the constants above, never from the request.
    await env.DB.prepare(
      `INSERT INTO ${product.table} (created_at, email, ${product.column}, terms_version, terms_accepted, updates_opt_in) VALUES (?, ?, ?, ?, 1, ?)`,
    )
      .bind(now.toISOString(), email, choice, product.termsVersion, body.updates === true ? 1 : 0)
      .run();
  } catch {
    return reply(503, { ok: false, error: 'unavailable' });
  }
  return reply(200, { ok: true });
}

/** For tests: forget that the table was created. */
export function resetSchemaCache(): void {
  schemaReady.clear();
}
