import { KIT_API_PATH, SKILL_API_PATH, handleKitDownload, handleSkillDownload, type KitApiEnv } from './starterKitApi';

/*
 * The site's Worker. Static assets are served by Cloudflare directly; this script only runs for /api/*
 * (wrangler.jsonc, assets.run_worker_first). Anything else under /api is a 404.
 */
type Env = KitApiEnv & { ASSETS: { fetch(req: Request): Promise<Response> } };

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === KIT_API_PATH) return handleKitDownload(req, env);
    if (url.pathname === SKILL_API_PATH) return handleSkillDownload(req, env);
    if (url.pathname.startsWith('/api/')) {
      return new Response(JSON.stringify({ ok: false, error: 'not-found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
      });
    }
    return env.ASSETS.fetch(req);
  },
};
