# Website transformation plan

The Bayes Group website (thebayesgroup.com). Phase 1 of 10: discovery and baseline. Written 2026-12-04 against `main` @ `743cc6f`.

**Progress (branch `bayes-transformation`, not deployed):**
- Phase 1 discovery and baseline: done (`28fe176`).
- Phase 2 brand and design system, new Home and navigation: done (`5377a75`).
- Phase 3 commercial enablement: built 2026-12-04. Four service-line pages, ten engagement offerings, `/solutions`, `/industries`. Commercial content **approved 2026-12-04** (D4; `docs/service-portfolio.md`, `docs/commercial-engagements.md`).
- Phase 4 Posterra product experience: built 2026-12-04. `/posterra`, `/posterra/capabilities`, `/posterra/architecture`; `/products` answers 301. Positioning and sources in `docs/posterra-product-positioning.md`; AI-specific security review in the private location. Open: C20, D11, D12.
- Release preparation, 2026-12-05: pull request checks added (`.github/workflows/bayes-site-ci.yml`: secret scan, type check, tests, build; dependency audit report only until Phase 7). They become a gate once `main` is protected and the check is required. Private preview of the branch on the home network.
- Phases 1-4 live 2026-12-07 (PR #69). Phase 5 started on branch `bayes-phase5`: research shortlist R1-R13 for a "What the research says" page and citations on service pages (`docs/research-shortlist.md`), approved 2026-12-07 (R1-R10; Gartner dropped) and built: `/insights/research`, citations on Fractional AI Leadership, Agentic AI Engineering, AI FinOps & Governance and Why Posterra, monthly link check.

This file is public, like the rest of this repository. Detailed security findings, the threat model and the attack surface inventory are kept in a private location, as the brief requires. Only a summary appears here.

## 1. Where the site stands

The site is technically in good shape and commercially underpowered.

- **Technical baseline is strong.** Lighthouse scores 98 to 100 in every category on 19 of 20 page/device runs, no layout shift, no blocking time, no broken links, one minor accessibility warning, valid structured data, a strict Content Security Policy and HTTPS everywhere. The redesign must not lose this.
- **Positioning is narrower than the company.** The hero and most copy speak to small and medium-sized businesses. Enterprise appears as a premium tier, not as a first-class audience. The four services (AI Enablement, Training, Custom Development, AI Operations) are generic labels with one-line descriptions, and every one quotes the same "2 to 6 weeks".
- **Credibility rests on claims, not evidence.** The strongest evidence the company has, Posterra and the founder's record, is present but not used as proof. Meanwhile the home page shows three industry systems "we design, build and run" that read like delivered client work but are not labelled as illustrative.
- **The look is a generic consulting template.** Navy and teal, serif headlines, AI-generated photos of boardrooms and workshops (which the brief rules out and which imply staff the company does not have), and long runs of identical cards. The home page is 14,500 px tall on a phone.
- **Missing pieces.** No privacy page, no legal page, no Solutions or Industries content, no dedicated Posterra page (it sits under "Products"), no `security.txt`, no social or GitHub profile links in structured data.

## 2. Architecture inventory

| Item | Finding |
|---|---|
| Framework | React 18 + React Router 6, built by Vite 5, TypeScript. Each route is prerendered to static HTML by `scripts/prerender.mjs` (server render via `entry-server.tsx`), then hydrated |
| Languages | TypeScript/TSX, CSS (no preprocessor), a little Node ESM for the build |
| Runtime dependencies | 3 direct (react, react-dom, react-router-dom); 9 runtime packages in total |
| Components | `src/components` (12: Header, Footer, Layout, CtaBand, ArticleBody/Card, ArchitectureDiagram, Motifs, Photo, Icons, Wordmark, ScrollManager); `src/pages` (11 pages) |
| Content | Typed TypeScript modules in `src/content/*.ts`; separate from presentation. No CMS |
| Design system | Tokens in `src/styles/theme.css` (colour, type scale, spacing, radii, shadows, focus ring); 818-line `global.css`; written spec in `DESIGN.md`. No component library |
| Routes | `/`, `/services`, `/products`, `/systems`, `/training`, `/engagements`, `/insights` (+3 articles), `/about`, `/contact`, 404 |
| Hosting | Cloudflare Workers static assets; worker `thebayesgroup`; `workers_dev` and preview URLs off |
| DNS | Cloudflare (proxied); registrar GoDaddy |
| Reverse proxy / CDN | Cloudflare edge (HTTP→HTTPS, www→apex redirects) |
| APIs | None |
| Contact form | No backend: the form validates in the browser and opens the visitor's email app (`mailto:`) to info@thebayesgroup.com |
| Authentication | None (no accounts, no cookies) |
| Analytics | Cloudflare Web Analytics, injected at the edge (cookieless) |
| Deployment | Cloudflare Workers Builds on every push to `main`: `npm run build`, then `npx wrangler deploy` |
| CI/CD | No GitHub Actions on this repo. Tests (Jest, 56 acceptance test files), Semgrep and Trivy run inside the coding pipeline before a PR is opened, not on `main` |
| Environments | Production only. No staging; non-production branch builds only check that the site builds |
| Secrets | None needed by the site; none found in the repository or its history |
| Logging / monitoring | Cloudflare analytics only. No uptime, certificate or deploy-failure alerting |
| Security controls | CSP (no inline script or style), HSTS, nosniff, Referrer-Policy, frame-ancestors none; TLS 1.2+ |

## 3. Live-site baseline

Captured 2026-12-03/04 with Playwright (Chromium) and Lighthouse 12.8.2. Screenshots of all 13 routes at 390, 768, 1440 and 1920 px are kept with the private audit material for the before/after comparison.

**Lighthouse (lab data, not field data):**

| Page | Mobile perf | Desktop perf | A11y | Best practices | SEO | Mobile LCP |
|---|---|---|---|---|---|---|
| Home | 98 | 100 | 100 | 100 | 100 | 2.09 s |
| Services | **89** | 100 | 100 | 100 | 100 | **3.16 s** |
| Products | 98 | 100 | 100 | 100 | 100 | 1.94 s |
| Systems | 98 | 100 | 100 | 100 | 100 | 1.84 s |
| Training | 99 | 100 | **98** | 100 | 100 | 1.61 s |
| Engagements | 99 | 100 | 100 | 100 | 100 | 1.71 s |
| About | 100 | 100 | 100 | 100 | 100 | 1.73 s |
| Contact | 99 | 100 | 100 | 100 | 100 | 1.74 s |
| Insights | 99 | 100 | 100 | 100 | 100 | 1.73 s |
| Article (ROI) | 99 | 100 | 100 | 100 | 100 | 1.71 s |

CLS 0.000 and total blocking time ≤ 11 ms everywhere. Services' mobile LCP is the first service photo (JPEG; WebP/AVIF and `fetchpriority` would fix it). Training has one heading-order issue (axe and Lighthouse agree).

**Crawl:** 13 routes, every internal and external link returns 200, the 404 page returns a real 404 with `noindex`, no horizontal overflow at any width, no console errors, unique titles and descriptions, canonical URLs, Open Graph tags and JSON-LD (Organization/ProfessionalService, WebSite, Person, SoftwareApplication, BlogPosting, BreadcrumbList).

## 4. Findings by area

### Brand and visual design
- Palette (navy `#0B1F3A`, teal `#1F8A8A`) is unrelated to Posterra's (indigo `#2A3A8C`, amber `#D4931C`). The brief's proposed palette **is** Posterra's palette, so adopting it ties company and product together.
- All eight scene photos (boardroom, atrium, team workshop, strategy session, office, meeting, SMB owner, development) were AI-generated for the November redesign. They say nothing specific and imply a team and clients. Replace with product screenshots, original diagrams and Bayesian motifs; keep the founder photo.
- Serif headline face with system sans body. Fine, but no distinctive typographic voice. The brief suggests Manrope or Inter, self-hosted (no third-party font requests, so the CSP stays tight).
- Repetition: two sections with the same "WHAT WE BUILD" eyebrow, many identical card grids, the same "Book a consultation" CTA 9 times in the source, about 3 per page.

### Content and positioning
- The value proposition is clear but SMB-only. Enterprise is "premium", not a first-class audience.
- Generic phrasing in places: "Our experts guide implementation", "We roll up our sleeves", "Seamless integration", "Our mission is to empower organizations".
- Capacity claims that a founder-led company should not make without approval: "A senior data scientist on call" (Partner tier), "Priority support" (Enterprise tier).
- Timelines conflict: Services quotes 2 to 6 weeks for Enablement, Training and Custom Development alike; Engagements quotes Jumpstart 2 to 4, Build 6 to 12 weeks; courses range from 4 hours to 4 weeks.
- About page: the founder bio says he "today leads enterprise AI and data platforms in manufacturing". The brief asks to correct anything that implies current employment with a former employer.
- The "Why Bayes" sentence is ungrammatical ("We apply Bayesian reasoning, belief updating, and continuously updating our models...") and is the only place the name's meaning is explained.
- Insights: three solid, specific articles (2026-12-02). No categories, reading times, related links or updated dates yet.

### Information architecture and navigation
- Eight top-level links plus a CTA. "Products" hides the flagship. "Systems" and "Engagements" are how-we-work pages competing with what-we-do pages.
- No problem-led entry point ("I need to control AI costs"), so visitors must map their need onto service names themselves.

### Conversion
- One path: Book a consultation → mailto form. It works, but on desktops without a configured mail app the visitor sees nothing happen (the success message says to email directly). No demo-led, GitHub-led or training-led paths beyond links.
- No measurement of CTA use (Cloudflare analytics counts page views only).

### SEO and discoverability
- Technical SEO is complete for the current pages (titles, descriptions, canonicals, sitemap, robots, JSON-LD, 404). Search Console verified and indexing requested.
- Gaps: no `sameAs` links (GitHub, LinkedIn) on Organization/Person; no Service schema per service line; Posterra lives at `/products`, not `/posterra`; little content for "fractional AI leadership", "AI FinOps", "private AI deployment", "AI governance consulting".

### Accessibility
- Strong: skip link, landmarks, labelled form fields, error summaries, visible focus ring, reduced-motion handling, contrast tests in the suite. One heading-order issue on Training.
- Not yet tested: keyboard-only walkthrough of every page and a screen-reader pass. Both are planned for Phase 8; no WCAG 2.2 AA conformance claim is made until then.

### Privacy and legal
- No privacy notice or legal page. Required at minimum: what the contact path collects (nothing, until the visitor sends an email), Cloudflare Web Analytics (cookieless), retention of inquiry emails, the demo (sample data only). A drafted notice needs founder approval and should get a professional legal review.

### Technical debt
- Stale `dist/` files are tracked in git despite `.gitignore`.
- Out-of-support build tooling (Vite 5) and an older React Router with published advisories (not reachable in this site, but they should be upgraded).
- `getPageTitle` duplicates route knowledge held in `seo.ts`; several content modules mix two generations of copy (for example "New content additions for redesign").
- 249 MB of agent run transcripts live alongside the app in the public repository.

### Security (summary)
- Site itself: small attack surface (static, no backend, no cookies), strict CSP, HSTS, modern TLS, no secrets in code or history, no forgotten subdomains, public demo is a static build with no server behind it.
- Main risks are around the site, in the deploy chain and account settings: production deploys from an unprotected branch with no CI gate; one deploy credential needs replacing; email-domain records can be tightened; a few secondary headers, CAA/DNSSEC and a disclosure policy are missing; dependency upgrades are due.
- Release-gate status today: **not met**, pending one founder action. Details in the private security report.

## 5. Claims that need founder verification before (re)publication

Everything below is on the live site today or proposed by the brief. Nothing new will be published until it is confirmed; existing claims stay as they are until the matching phase replaces them.

| # | Claim | Where | Needed |
|---|---|---|---|
| C1 | Listed inventor on 35 US patents | Home, About | Confirm exact count and wording |
| C2 | MS in Data Science, University of Wisconsin-Oshkosh | About | Confirm |
| C3 | Certified Agentic AI System Architect (ADaSci) | About | Confirm exact credential name |
| C4 | Microsoft Certified Solutions Expert: Data Management and Analytics | About | Confirm (Microsoft retired MCSE titles; say "earned" or give a year) |
| C5 | Lean Six Sigma Green Belt | About | Confirm |
| C6 | Twelve years in financial technology | About | Confirm |
| C7 | "Today leads enterprise AI and data platforms in manufacturing" | About | Correct per the brief: current role? preferred wording? |
| C8 | ~30 years in technology; ~20 years in leadership | Proposed (brief) | Confirm exact figures |
| C9 | Master's research on gradient boosting and GNNs for configuration management databases | About | Confirm OK to publish |
| C10 | Public title: "Founder & Principal" | About, JSON-LD says "Founder" | Choose one |
| C11 | "Every engagement is led by our founder" / "a senior data scientist leads every engagement" | Home, About ("he leads every engagement personally") | **Resolved 2026-12-04:** reworded to "he sets the standard every engagement is held to" (in case staffing grows); the Enterprise tier's "Senior, founder-led delivery" removed |
| C12 | "A senior data scientist on call", "Priority support" | Engagements | **Removed in Phase 3; removal approved 2026-12-04.** Managed AI Engineering replaces Partner without either promise |
| C13 | Engagement durations (all tiers) and service durations | Services, Engagements | Phase 3 draft: durations now appear only on the ten offerings (`docs/commercial-engagements.md` section 1); the per-service "2 to 6 weeks" is gone. Build (6 to 12 weeks) became the Agentic AI Accelerator at 4 to 8 weeks. **Approved 2026-12-04** |
| C14 | Course list, formats and durations | Training | Confirm which you will deliver |
| C15 | Posterra: 12 cloud providers; connectors for Entra ID, ServiceNow, Workday, Salesforce; signed evidence packs for EU AI Act, ISO/IEC 42001, NIST AI RMF; runs on laptop, DGX Spark, AKS | Home, Products | Code exists for each (checked against Posterra `9f997ff`). **Confirmed 2026-12-04: all of them tested against real tenants/clusters.** Maturity label (0.6.0) still shown 2026-12-07 (founder): Posterra marks AI estate, AI usage, AI ledger, Savings, Models and Connections Beta; the site labels those capabilities Beta and no longer says every feature was tested against real systems. |
| C16 | Three "Systems we design, build and run" examples | Home | **Answered 2026-12-04: real past work.** Phase 2 shows them as "Systems our founder has designed and delivered", attributed to John Platais's work, organizations not named. **Confirmed 2026-12-04:** wording approved and the descriptions can be published without naming or asking the organizations. **Changed 2026-12-05 (John):** attributed to the company: "Systems we have delivered", and the Agentic AI Engineering page says "We have delivered systems like these." |
| C17 | Founder photo | About | Confirm approved |
| C18 | "We reply within one business day" | Contact | **Confirmed 2026-12-04:** keep as written |
| C19 | Home credibility panel: "FinTech and manufacturing: AI and data leadership"; founder paragraph "led machine-learning work in financial technology and enterprise AI and data platforms in manufacturing" | Home | **Confirmed 2026-12-04:** accurate |
| C20 | Posterra integrations beyond C15 (agent platforms, spend sources such as SAP Concur, Ramp, Brex, observability destinations such as Splunk, Datadog, Dynatrace) | `/posterra/architecture` | Shown as "Supported in 0.6.0" from the Posterra docs. Confirm they were tested, or the page marks the untested ones |
| C21 | Expertise model: "Every engagement is led by The Bayes Group"; specialist skills brought in as the work requires (data engineering, software development, cloud/platform/security, training and change management) | Home ("Who you'll work with"), About ("How we work with you") | **Confirmed by John 2026-12-07:** specialists are independent subcontractors (not LLC staff), always contracted through the LLC. John then decided clients care that their needs are met, not how the team is assembled: no credibility strip, and no subcontracting or contract mechanics in site copy. C11 still holds: no page says the founder personally leads every engagement |
| C22 | Starter kit terms of use (demonstration only, "as is", no warranty, no liability, Apache 2.0) and the privacy notice (what the kit download keeps, Cloudflare Web Analytics, no cookies, deletion on request) | `/posterra/starter-kits`, `/privacy`, each kit's DISCLAIMER.md | Drafted 2026-12-08 at John's request ("strict disclaimers", email and acknowledgement required). Not legal advice: have counsel review before launch, and raise `TERMS_VERSION` in `src/content/starterKits.ts` whenever the terms change |
| C23 | Skill builder terms of use ("as is", no warranty, no liability, review before installing, the checks are not an audit, no affiliation with Anthropic, OpenAI, GitHub, Cursor or Google), the vendor names and install steps, and the privacy notice's skill builder entry | `/tools/skill-builder`, `/tools`, `/privacy` | Drafted 2026-12-08 at John's request. Install folders and options were read from each vendor's documentation that day (sources listed in `src/content/skillBuilder.ts`); recheck them when a vendor changes its skills support. Not legal advice: have counsel review with C22, and raise `SKILL_TERMS_VERSION` whenever the terms change |
| C24 | The skill article's facts: Anthropic published Agent Skills as an open standard in December 2025; the specification suggests keeping SKILL.md under 500 lines and about 5,000 tokens; the install folders per tool; Claude Code, Copilot and Codex settings for invoking a skill only by name | `/insights/how-to-write-an-ai-skill`, the skill builder FAQ | Written 2026-12-08 from the same vendor documentation as C23; recheck with C23 when a vendor changes its skills support |
| C25 | Training is fully customized to each client and presented by trained, professional educators | `/training` (hero, "Built around your team", description), Home and Services training lines | Stated by John 2026-12-08. Replaces "taught by a working data scientist". Before naming any educator or adding credentials, confirm who presents and how they are trained |

## 6. Proposed information architecture

Follows the brief's suggested navigation, with fewer new pages: Industries is one page, not five; Solutions is one page with intent paths.

| Nav | URL | Source | Notes |
|---|---|---|---|
| Solutions | `/solutions` (new) | new | Problem-led: "control AI costs", "automate a process", "need AI leadership", "move a prototype to production"... each pointing to a service, an engagement and a resource |
| Services | `/services` | existing | Re-cut into service lines (see Phase 3), anchors kept where possible |
| Posterra | `/posterra` (new) | `/products` | **Built in Phase 4:** overview plus `/posterra/capabilities` and `/posterra/architecture`; `/products` answers 301 (`public/_redirects`) |
| Training | `/training` | existing | Catalogue by audience |
| Industries | `/industries` (new) | home examples | Built in Phase 3 without hypothetical scenarios: applications, services that fit, and links to real past work (C16), so no labels are needed. Nested under Solutions in the header to keep six items |
| Insights | `/insights` | existing | URLs unchanged |
| About | `/about` | existing | Founder narrative, why "Bayes" |
| CTA | `/contact` | existing | Context-aware topic from the link that brought the visitor |
| Secondary | `/engagements`, `/systems` | existing | Kept at the same URLs; linked from Services, Solutions and the footer instead of the top nav |
| Footer only | `/privacy` (new), `/.well-known/security.txt` (new) | new | Legal and disclosure |

Redirects are implemented with a Cloudflare `_redirects` file (static, free), with tests that every old URL lands on a 200.

## 7. Prioritized implementation plan

Order follows the brief's phases. Each phase ends with a commit series on this branch, a local build, the full test suite, a Lighthouse and axe run, and a short review with you. **Nothing reaches production until the Phase 9 release gate and your approval.**

| Phase | Work | Size | Blocked on |
|---|---|---|---|
| **2 Brand and design system** | Tokens moving to the Posterra-family palette (indigo, amber, navy, cloud) with contrast tests; self-hosted Inter or Manrope; spacing, radii, elevation, motion tokens; components (Hero, Section, ServiceCard, FeatureBlock, UseCase, Diagram, ArticleCard, PackageCard, CtaBand, Nav with accessible dropdown, Footer); Bayesian motifs as static SVG + CSS (prior-to-posterior curve, evidence flow), reduced-motion aware, no inline styles so the CSP stays strict; new navigation; homepage rebuilt around sections A to K of the brief; illustrative labels on examples; photos replaced except the founder's; remove tracked `dist/` | Large | D2 (palette OK), D3 (photo direction), C16 |
| **3 Commercial enablement** | Service lines re-cut (draft: 4 emphasized offerings: Fractional AI Leadership, AI FinOps & Governance, Agentic AI Engineering, Posterra Implementation & Support; plus Strategy, Applied Data Science, Platform Engineering, LLMOps and Education as supporting lines); draft engagement packages reconciled from Jumpstart/Build/Partner/Enterprise and the brief's 10 offerings; `/solutions`, `/industries`; `docs/service-portfolio.md`, `docs/commercial-engagements.md` | Large | D4, C11 to C13 |
| **4 Posterra** | `/posterra` with the five pillars (Build, Connect, Observe, Govern, Optimize), only verified capabilities, maturity labels, real screenshots, architecture diagram showing required integrations, deployment options, licensing (Apache-2.0), demo / GitHub / docs / implementation CTAs; 301 from `/products`; product claim check against the repo; Posterra AI-security review (separate, product-level); `docs/posterra-product-positioning.md` | Medium | C15 |
| **5 Training, About, Insights** | Training catalogue by audience with outcomes, prerequisites, format, indicative duration; founder narrative rewritten (not a résumé), why "Bayes"; Insights categories, reading time, related articles, updated dates, LinkedIn-ready template, editorial backlog | Medium | C1 to C10, C14, C17 |
| **6 Conversion and optimization** | Context-aware contact (topic preset from the referring CTA); fallback when no mail app opens (copy address button); privacy-respecting CTA counts (Cloudflare Web Analytics custom events if available on the free plan, else none); one interactive resource (recommended: AI cost estimator with dated, sourced pricing assumptions, no backend); `/privacy`; SEO additions (`sameAs`, Service schema, Posterra SoftwareApplication refresh); image formats (WebP/AVIF); accessibility pass | Medium | D5, D6 |
| **7 Security hardening** | GitHub Action on PRs to `main` (install, test, build, secret scan, dependency scan, SBOM); branch ruleset requiring it; dependency upgrades (React Router 7, Vite 6/7) with full regression; header additions (Permissions-Policy, COOP, CORP, CSP `object-src`/`form-action`/`upgrade-insecure-requests`); `security.txt` + disclosure policy; DNS hardening (CAA, DNSSEC, SPF/DMARC); demo `noindex` + HSTS (Posterra repo change); pipeline: scan `.agent-run/` before publishing; incident runbook | Medium | D1, D7, D8, D9 |
| **8 Validation** | Playwright functional + visual regression at 4 widths, keyboard and screen-reader passes, Lighthouse/axe on every page, local ZAP baseline scan, link and claim check, `docs/website-validation-report.md` | Medium | none |
| **9 Release gate** | Security checklist, content and commercial approval, rollback rehearsal (Cloudflare "rollback to previous deployment" plus git revert), founder go/no-go | Small | You |
| **10 Continuous improvement** | Dependency and security cadence, editorial calendar, backlog | Ongoing | none |

**Quick wins that can land in Phase 2 without new decisions:** fix the Training heading order, the Services LCP image, the "Why Bayes" sentence, the duplicate "WHAT WE BUILD" eyebrow, and the illustrative labels (unless C16 says otherwise).

## 8. Founder decisions

**Now (blocks the release gate, not the work):**
- **D1.** One deploy credential must be replaced; details in the private security report.

**Before Phase 2:**
- **D2.** Adopt the Posterra-family palette (indigo `#2A3A8C`, amber `#D4931C`, midnight navy, cloud) for the company site? Logo and wordmark stay.
- **D3.** Replace the AI-generated scene photos with product screenshots, diagrams and motifs (keep the founder photo)?
- **D10.** How the build happens: (a) Claude Code works directly on this feature branch, phase by phase, reusing the pipeline's tests and scanners; or (b) one pipeline run per phase, targeting this branch. Recommended: **(a)** for Phases 2 to 6. These phases are design-heavy and span many files, and the pipeline's one-run-one-PR-to-main flow does not match a long-lived release-gated branch. The pipeline's checks still apply.

**Before Phase 3:**
- **D4.** Service lines and the four emphasized offerings (including Fractional AI Leadership, which is new); the draft packages and durations will come to you as a table to approve. No prices. **Approved 2026-12-04** as built (four lines, ten offerings, durations, merged assessment, C12 removals); record in `docs/commercial-engagements.md` section 5.

**Before Phase 5:**
- Claims C1 to C14 and C17 to C19 in section 5.

**Before Phase 6:**
- **D5.** Keep the `mailto:` contact (no backend, nothing to secure) or add a form backend (a Cloudflare Worker plus Email Routing and Turnstile, all free tiers, but new attack surface and a privacy update)? Recommended: keep `mailto:` and add the copy-address fallback.
- **D6.** Approve the privacy notice text (and whether to get a legal review).

**From Phase 4:**
- **D11.** Publish candidate Posterra Enterprise (paid) features? Recommended: not until the open-core licensing proposal in the Posterra repo is decided. Not on the site now.
- **D12.** Publish the Posterra v0.6.0 GitHub release (signed chart and images) before the website goes live: the site says 0.6.0, while GitHub's latest release is v0.4.0. Posterra repo action.
- **Posterra security fixes** from the private AI security review (egress policy and the URL component, approval for write actions, output guardrails): Posterra core changes, separate authorization.

**Before Phase 7:**
- **D7.** DNS and email changes (CAA, DNSSEC, SPF, DMARC reporting and enforcement).
- **D8.** GitHub settings you control: branch ruleset on `main`, Dependabot alerts.
- **D9.** A monitored address for `security.txt` (for example security@ as an alias of info@).

## 9. Deliverables map

| Brief deliverable | Location |
|---|---|
| This plan | `docs/website-transformation-plan.md` (here) |
| Brand and design system | `docs/brand-and-design-system.md` (Phase 2; supersedes `DESIGN.md`) |
| Service portfolio, engagements | `docs/service-portfolio.md`, `docs/commercial-engagements.md` (Phase 3, DRAFT) |
| Posterra positioning | `docs/posterra-product-positioning.md` (Phase 4) |
| Content strategy | `docs/` (Phase 5) |
| Architecture, validation, runbook, deployment and rollback, backlog | `docs/` (Phases 7 to 10) |
| Security documentation (§23.17), SBOM, test results | Private location, outside this public repository |
