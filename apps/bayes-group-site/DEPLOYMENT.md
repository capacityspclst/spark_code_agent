# DEPLOYMENT.md

## Static deployment

**Contact email:** info@thebayesgroup.com
`npm run build` runs `vite build`, bundles the server renderer and then prerenders one HTML file per page listed in `src/seo.ts` (`PAGES`), plus each article, into `dist/`:

- `dist/index.html` (/)
- `dist/services/index.html`
- `dist/services/fractional-ai-leadership/index.html`
- `dist/services/ai-finops-governance/index.html`
- `dist/services/agentic-ai-engineering/index.html`
- `dist/services/posterra-implementation/index.html`
- `dist/solutions/index.html`
- `dist/industries/index.html`
- `dist/systems/index.html`
- `dist/training/index.html`
- `dist/engagements/index.html`
- `dist/about/index.html`
- `dist/contact/index.html`
- `dist/posterra/index.html`
- `dist/posterra/capabilities/index.html`
- `dist/posterra/architecture/index.html`
- `dist/posterra/code/index.html`
- `dist/posterra/starter-kits/index.html`
- `dist/privacy/index.html`
- `dist/tools/index.html`
- `dist/tools/skill-builder/index.html`
- `dist/insights/index.html`
- `dist/insights/how-to-write-an-ai-skill/index.html`
- `dist/insights/measure-ai-roi-before-you-build/index.html`
- `dist/insights/where-does-your-ai-money-go/index.html`
- `dist/insights/ai-use-policy-small-business/index.html`
- `dist/404.html`

Upload the `dist/` folder as it is to any static host. Every page works without a backend except the downloads on `/posterra/starter-kits` and `/tools/skill-builder`, which need the Worker API below.

No SPA rewrite rule or fallback is needed, because every page is its own file. Do not add a `_redirects` catch-all or an index.html fallback in the server config.

Unknown addresses get `404.html`. Configure this on hosts that need it, for example nginx:

```nginx
location / {
  try_files $uri $uri/ =404;
}
error_page 404 /404.html;
```

To check a deployment, open `/services` (200, its own title) and an unknown address such as `/no-such-page` (status 404 showing "Page not found").

## Cloudflare (thebayesgroup.com)
The live site runs on Cloudflare Workers static assets, built by Workers Builds from `main`:

- Path (root directory): `apps/bayes-group-site`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Non-production branch deploy command: `npx wrangler versions upload`

`wrangler.jsonc` serves `dist/`, returns `404.html` with status 404 for unknown addresses (`not_found_handling: "404-page"`) and serves pages without a trailing slash (`/services/` redirects to `/services`), matching the canonical links and sitemap. It also turns off the `thebayesgroup.<account>.workers.dev` address and per-version preview URLs (`workers_dev: false`, `preview_urls: false`), so the site is served only on thebayesgroup.com; set in the file because a dashboard toggle is undone by the next deploy. Non-production branch builds still check that the site builds. `public/_headers` sets the security headers below (the CSP allows Cloudflare Web Analytics, which Cloudflare injects at the edge: its script from static.cloudflareinsights.com and its beacon to cloudflareinsights.com) and a long cache on `assets/`. `.node-version` pins Node 24 for the build.

## Worker API (free tool downloads)
`worker/index.ts` runs only for `/api/*` (`assets.run_worker_first`); every other request is a static file, as before. It has two endpoints (`worker/starterKitApi.ts`), which record a download before the browser builds the file: `POST /api/starter-kits/download` (email, kit, terms version, opt-in for news and time) and `POST /api/skill-builder/download` (the same, with the AI tool chosen instead of the kit). They store no IP address and nothing the visitor typed into the tool. They accept only same-site requests (Origin `https://thebayesgroup.com`), check the email, the kit or tool, the acceptance and the terms version, drops requests that fill the hidden field bots fill, and allows 5 downloads a minute from one address (the `KIT_LIMIT` rate limit binding).

Records go to the D1 database bound as `DB`. One-time setup, before the first deploy that includes the Worker:

1. Create the database: `npx wrangler d1 create bayes-site`, or Cloudflare dashboard, Storage & databases, D1, Create.
2. Put its id in `wrangler.jsonc` (`d1_databases[0].database_id`). A test fails while the placeholder is there, so the change cannot merge without it.

The Worker creates the `starter_kit_downloads` and `skill_builder_downloads` tables on first use. To read the records: dashboard, D1, `bayes-site`, Console: `SELECT created_at, email, kit, terms_version, updates_opt_in FROM starter_kit_downloads ORDER BY created_at DESC;` and `SELECT created_at, email, tool, terms_version, updates_opt_in FROM skill_builder_downloads ORDER BY created_at DESC;`. To delete someone's records on request, run `DELETE FROM starter_kit_downloads WHERE email = '...';` and `DELETE FROM skill_builder_downloads WHERE email = '...';`.

If the database is missing or unreachable, the endpoint answers 503 and the page shows an error; no kit is downloaded without a record.

## Pull request checks
`.github/workflows/bayes-site-ci.yml` (at the repository root) runs on every pull request to `main` that changes this app: a gitleaks secret scan (the binary's checksum is verified), `npm ci`, the type check, the tests and the build. It also runs `npm audit --omit=dev`, report only until the known react-router advisories are fixed (Phase 7). Actions are pinned to commit SHAs and the job can only read the repository. To make it a gate, protect `main` in GitHub: require a pull request, and require the status check `checks` from `bayes-site-ci` to pass before merging. A merge to `main` is what deploys, so nothing reaches thebayesgroup.com without passing these checks.

## SEO files
`dist/` also contains `robots.txt` (allows everything and points to the sitemap), `sitemap.xml` (generated at build by the prerender step; it lists the eight pages at https://thebayesgroup.com: `/`, `/services`, `/posterra`, `/systems`, `/training`, `/engagements`, `/about`, `/contact`, plus `/insights` (research findings and articles), the four articles `/insights/how-to-write-an-ai-skill`, `/insights/measure-ai-roi-before-you-build`, `/insights/where-does-your-ai-money-go` and `/insights/ai-use-policy-small-business`, and the other pages listed above), `favicon.svg` (linked from every page), `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `images/og-card.png` (the default link-sharing card), `images/og-skill-builder.png` (the card for `/tools`, `/tools/skill-builder` and the skill article), `images/og-starter-kits.png` (the card for `/posterra/starter-kits`) and `dist/images/` (holds the site's photos). All of these except `sitemap.xml` are copied from `public/`.

## Redirects
`public/_redirects` (copied to `dist/_redirects`) answers `/products` and `/products/` with a 301 to `/posterra`, the Posterra overview's address since Phase 4. The app also sends `/products` to `/posterra` in the browser, for in-app links and local preview servers that ignore `_redirects`. After a deploy, check: `curl -sI https://thebayesgroup.com/products` returns `301` with `location: /posterra`. Since 2026-12-07 it also answers `/insights/research` and `/insights/research/` with a 301 to `/insights`, where the research findings now open the page (the app redirects in the browser too).

## Security headers
Set these headers on the host:

- `Content-Security-Policy: default-src 'self'; style-src 'self'; script-src 'self' https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com; img-src 'self' data:; base-uri 'self'; frame-ancestors 'none'`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains` (HTTPS only)
- Serve everything over HTTPS and cache `assets/` (hashed file names) for a long time.
