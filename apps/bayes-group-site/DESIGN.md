# DESIGN.md: The Bayes Group marketing site (prerendered static)

Current-state page spec for the website transformation (2026-12, branch `bayes-transformation`), updated for Phase 3.
- **Brand and design system** (colour, type, tokens, components, motifs, motion, accessibility rules): `docs/brand-and-design-system.md`.
- **Plan, claims register and decisions:** `docs/website-transformation-plan.md`.
- **Service lines and engagements (approved by the founder 2026-12-04, D4):** `docs/service-portfolio.md`, `docs/commercial-engagements.md`.

Phase 2 changed the look of every page, rebuilt Home, and introduced the grouped header and footer. Phase 3 re-cut Services into four service lines with their own pages, rebuilt Engagements around ten offerings, and added Solutions and Industries. Phase 4 replaced Products with three Posterra pages at `/posterra`. Training and About content is unchanged until Phase 5.

## Users and goal
**Users:** owners, operations leaders and technical managers at small and medium-sized businesses, and enterprise leaders. They arrive from search, referrals or shared links, often on a phone, and they distrust AI hype. Many already pay for AI tools and want that spend under control.

**The one job:** within a minute, see that this firm builds specific, measurable AI and can run and govern the AI already in use, then book a consultation or try Posterra.

## Primary flow
1. **Land on Home (`/`).** The hero gives the line, the value proposition, **Explore our services** and **Discover Posterra**.
2. **Press Book a consultation** (header, phone Menu panel, closing band or any CTA band). `/contact` opens, scrolled to the top with `<main>` focused.
3. **Fill in Name, Email and Message.** The topic select is optional.
4. **Press Send message.** The mailto link opens with the topic in the subject and body to info@thebayesgroup.com, the form clears, and the success banner shows.

**Secondary paths**
- Outcome links on Home → the service that delivers each outcome.
- Capability tiles → `/services#…` (the old anchors, which land on the matching service-line card); **All services** → `/services`.
- Posterra showcase → live demo (new tab), GitHub (new tab), **More about Posterra** (`/posterra`), **Build a free starter kit** (`/posterra/starter-kits`), **Have us run it for you** (`/engagements#managed-ai-operations`), **Implementation and support** (`/services/posterra-implementation`).
- **Problem first:** Solutions → a problem → its service page, its first engagement (`/engagements#{id}`) or an article.
- **Sector first:** Industries → a sector → the services that fit, or past work on Home (`/#past-work`).
- **Service first:** Services → a line page → How to start (engagement cards) → Book a consultation.
- Header Solutions disclosure → By problem, Industries. Header Services disclosure → All services, the four service lines, Engagements, How we build.
- Footer → every section, the Posterra demo and source.

## Pages
- `/`, `/solutions`, `/industries`, `/services`, `/services/fractional-ai-leadership`, `/services/ai-finops-governance`, `/services/agentic-ai-engineering`, `/services/posterra-implementation`, `/posterra`, `/posterra/capabilities`, `/posterra/architecture` (`/products` answers 301 to `/posterra`), `/systems` ("How we build"), `/training`, `/engagements`, `/about`, `/contact`, `/insights` and three articles, `404.html`. An unknown `/services/{slug}` renders Page not found.
- Prerendering follows `PAGES` in `src/seo.ts`. `sitemap.xml` (20 URLs) and `robots.txt`.

## Home (`/`)
Section letters follow the brief. Content lives in `src/content/home.ts`; the page is `src/pages/HomePage.tsx`.

| | Section | Surface | Contents |
|---|---|---|---|
| A | Hero | Navy | Eyebrow "Evidence. Engineering. Impact.", h1 "AI that works. Evidence that proves it.", value proposition, two buttons, the evidence-update chart in an instrument frame with a text legend and caption |
| B | Credibility | White panel overlapping the hero | Four founder credentials (35 US patents, MS Data Science, FinTech and manufacturing leadership, Posterra), with "These are the credentials of our founder, John Platais." |
| C | Outcomes | White | Eight outcome links, each naming the service page that delivers it |
| D | Capabilities | Cloud | Bento: AI FinOps & Governance (feature tile, Posterra savings screenshot), Agentic AI Engineering (network illustration from 768px), Fractional AI Leadership, Training |
| E | Posterra showcase | Navy, `id="posterra"` | Tag, h2, subtitle, description, demo and GitHub buttons, three text links, ledger screenshot in a screen frame, five pillars (Build, Connect, Observe, Govern, Optimize), a flow diagram, and the boundary note |
| F | Past work | White, `id="past-work"` | "Systems we have delivered": three real systems, organizations not named: problem, system, how it is sustained |
| G | Method | Cloud | Eyebrow "How we work": six steps (Assess → Improve) and what runs through every stage |
| H | Collaboration | White | What people bring and what AI brings, around the collaboration loop |
| I | Founder | Cloud | Portrait, role, two paragraphs, link to About |
| J | Insights | White | Three latest articles |
| K | Closing | Navy-deep | "Let's turn your AI opportunity into something that works.", Book a consultation, three other paths (including Start from your problem → `/solutions`) |

**Edge states**
- Long words wrap (`overflow-wrap: anywhere`); grid children have `min-width: 0`.
- Images reserve their box through width and height attributes. A failed screenshot keeps its frame and shows its alt.
- With reduced motion the chart shows complete, with no animation.
- Nothing scrolls sideways at 390px.

## Header and footer
- **Header:** wordmark; Solutions, Services and Posterra (each a link plus a disclosure button for its pages; Posterra's lists Overview, Capabilities, Architecture and deployment, Implementation and support), Training, Insights, About; **Book a consultation**. Industries sits under Solutions so the bar keeps six items. Desktop from 1100px; below that, the Menu button and panel with the sub-pages listed under each section. The active section has an amber underline; Solutions is active on `/industries`.
- **Footer:** brand column (wordmark, "Fractional AI leadership, AI FinOps and governance, agentic AI engineering and training.", location line, email), then Solutions, Services, Posterra (Overview, Capabilities, Architecture, Live demo, Source on GitHub) and Company groups (two columns from 768px, four from 1024px), then the copyright and "Evidence. Engineering. Impact."

## Commercial pages (Phase 3)
Content: `src/content/portfolio.ts`, `engagements.ts`, `solutions.ts`, `industries.ts`. Every page ends with the navy **ContactBand** (eyebrow "Next step", h2, Book a consultation, one secondary link).

- **Services (`/services`):** hero with the intro line; four service-line cards (icon, eyebrow, stretched title link, one line, three deliverables, aria-hidden "Explore …"), each card `id` = its slug, with hidden alias anchors `#enablement`, `#ai-operations`, `#custom-development`; "Also in our practice" (three supporting capabilities and Training, `id="training"`, linking `/training`); "Start small, build, then run" strip listing all ten offerings with durations under Start, Build and Run.
- **Service line (`/services/{slug}`):** navy hero with breadcrumb (Services › line), problem, Book a consultation and Ways to engage; the media slot shows the ledger screenshot (FinOps), the policies screenshot (Posterra) or a brand illustration (the other two). Then What we hear (problem and audience panel), The work (six capabilities; Agentic adds the supporting capabilities, `id="supporting"`), Deliverables and outcomes (deliverable chips, outcomes, situations; Agentic links past work), Where Posterra fits / About Posterra (navy note), How to start (`id="ways-to-engage"`, engagement mini-cards with durations), Related services.
- **Engagements (`/engagements`):** hero with Start / Build / Run jump links; one section per stage (`#stage-start` and so on) of offering cards (`article#{id}`): icon, duration, name, For, problem, What you receive, and a closed **Scope and next step** disclosure holding scope, Your part, outcome and next step. Cards in a row share a height, with the disclosure at the bottom. Hidden alias anchors `#jumpstart`, `#build`, `#partner`; Enterprise programs band `#enterprise`; Not sure which fits.
- **Solutions (`/solutions`):** h1 "Start from your problem", link to Industries; eight problem cards (two columns from 1024px), each with Service, A way to start (with duration) and Read first.
- **Industries (`/industries`):** h1 "Where we apply AI", jump links; five sections (manufacturing, financial services, professional services, retail and distribution, small and medium-sized businesses), alternating white and cloud: intro, founder experience or past-work link where true, a note where needed (financial services: not legal or regulatory advice), Where AI helps, Services that fit. No client names, case studies or invented scenarios.

## Posterra pages (Phase 4)
Content: `src/content/posterra.ts`; positioning and sources: `docs/posterra-product-positioning.md`. Each page's navy hero starts with the Posterra tabs (Overview, Capabilities, Architecture; the current one underlined in amber) and ends with the ContactBand ("Request a demonstration").

- **Overview (`/posterra`):** eyebrow "Posterra · Open source · Apache-2.0", h1 "One control plane for your AI ecosystem.", lead, one sentence, Try the live demo and View source on GitHub (both new tab), version line (0.6.0, December 2026, release notes); the Posterra Home screenshot in a screen frame. Then Why Posterra; five pillar rows (name linking to `/posterra/capabilities#{pillar}`, summary, three capability chips); seven audiences as rows; gallery of eight real screens (two columns from 768px, each opens full size in a new tab, captioned); navy boundary note linking to the architecture page's boundaries; six ways to start.
- **Capabilities (`/posterra/capabilities`):** breadcrumb, h1 "What Posterra does today", pillar jump links; legend (green "Available in 0.6.0", amber "Roadmap") with the pre-1.0 note; one section per pillar (`#build` … `#optimize`): capability cards (badge, name, one sentence, Documentation link to the Posterra docs, new tab), two columns for pillars with four capabilities, three otherwise; a dashed Roadmap box.
- **Architecture (`/posterra/architecture`):** breadcrumb, h1 "How Posterra fits into your estate", jump links. `#diagram`: HTML diagram in a cloud panel: people and software (indigo box), AI outside Posterra (dashed box), labelled arrows (dashed where an integration is needed), Posterra's seven parts on navy, then local models, cloud providers, business systems and operations tools; caption explains solid and dashed. `#boundaries`: table (area, what Posterra sees, what it needs) that becomes stacked cards below 768px, plus the boundary sentence. `#deployment`: three cards with "You need". `#integrations`: six groups of chips. `#open-source`: four points, Built on, licence links, and a Releases panel (0.6.0 to 0.1.0).
- **Posterra Code (`/posterra/code`, 2026-12-13):** content `src/content/posterraCode.ts` (version, download address, copy checked against Posterra's `docs/posterra-code.md`). Tab "Posterra Code" between Architecture and Starter kits. Hero: breadcrumb, eyebrow "Posterra Code · VS Code extension · Open source", h1 "A coding agent that shows you its plan first.", lead, one sentence, **Download for VS Code** (amber, same tab: the VSIX on the GitHub release `posterra-code-v{version}`, which Posterra's `release-vscode.yml` publishes) and View source on GitHub (new tab), version line (version, size, VS Code 1.90, checksum and release notes); the skill-cards panel in a screen frame, cut off with a fade. `#install`: three numbered steps (the terminal command wraps only between words), a second Download button and three notes (forks, trusted folders, not on the Marketplace). `#how`: three real panel screens (skills, skill form, a task waiting for approval), 720x1640, three across from 1024px. `#sign-in`: two cards, organization's Posterra and your own key, each with an Availability line (organization sign-in needs the coding agents API: next Posterra release). `#features`: six cards and a documentation link. Navy open-source note, then the ContactBand ("Talk to us", Posterra Implementation & Support). Also linked from the Posterra and Free tools menus, the footer and the third free-tool card (tool cards three across from 1024px). New version: bump `VERSION` and retake the screens if the panel changed.

## Other pages (look changed, content unchanged)
- **About:** the "Leadership" eyebrow above Founder. The generated office photo is gone. From 1024px, Our mission puts the statement left and Why Bayes right, and the founder card puts portrait, role and credentials beside the bio.
- **Training:** the banner photo is replaced by the data-grid motif; the catalog has a visually hidden h2.
- **Contact:** generated photo removed. Topics now follow the service lines (see below).

## Insights and research (Phase 5)
- **`/insights`:** research first, then our articles (founder 2026-12-07: the independent findings are the more credible, better-known part). Navy hero ("Insights", jump links to the four research themes and "Our articles"); a note that findings are in our words, figures as published, publishers don't endorse us, and "Last reviewed"; four theme sections (AI value and getting to production; Shadow AI and agents; Security and regulation; The cost of AI), each a grid of finding cards (source · date, finding as h3, the figures, "Why it matters", the report link in a new tab and the related service or Posterra page, `id="r1"`...); then "Our articles" (`id="articles"`, article cards with h3 titles). Content: `src/content/research.ts` (R1-R10 of `docs/research-shortlist.md`), `ResearchSections`.
- **`/insights/research`** (live 2026-12-07 for a few hours) answers 301 to `/insights` (`public/_redirects`; `Navigate` in the app).
- **Citations:** `ResearchCitation` under "What we hear" on Fractional AI Leadership (R1, 95%), Agentic AI Engineering (R2, 5%) and AI FinOps & Governance (R7, 98%), and in Why Posterra (R3, over 90%): the figure, one sentence, the source (new tab) and "More research" linking to the finding on `/insights`.

## Accessibility
See `docs/brand-and-design-system.md` section 8. Page-specific:
- Home has one h1 and ten h2 sections, in the order above. Pillars in the showcase are h4 under a visually hidden h3.
- "Learn more" links are named "Learn more about {service}".
- Header submenu links are named by their label and described by their one-line description.
- Banned words in UI copy, alt text, titles and descriptions: "example", "examples", "illustrative". The article bodies are exempt.

## Content kept from earlier changes

**AI Operations section** (now the AI FinOps & Governance line, `/services/ai-finops-governance`; Phase 3 kept these items, inserted "Model cost benchmarking and routing" in place of "Cost reduction" and widened "Compliance evidence" to "Risk and compliance readiness"). The original items were:

| Item | Description |
|---|---|
| AI inventory and ownership | "We find every AI tool, agent and API key in use, sanctioned or not, and give each one an owner." |
| AI spend tracking and chargeback | "One monthly report of every AI cost, from seats and add-ons to API calls and GPUs, charged to the teams that use them." |
| Data-protection policies | "Rules that block or redact customer data before a model ever sees the prompt." |
| Cost reduction | "We shadow-test cheaper or local models on real calls and switch only when the answers hold up." |
| Compliance evidence | "Evidence for the EU AI Act, ISO/IEC 42001 and the NIST AI RMF, drawn from what actually ran." |
| Setup or ongoing management | "A one-time setup that hands the dashboards and runbooks to your team, or a monthly managed service with a spend review each month." |

**Contact topics:** Fractional AI Leadership, AI FinOps & Governance, Agentic AI Engineering, Posterra Implementation, Training, Not sure yet.

**Insights:** the last paragraph of "where-does-your-ai-money-go" is exactly the text given in the task, with the links [Posterra](/posterra), [AI FinOps & Governance](/services/ai-finops-governance) and [book a consultation](/contact). All other article text is unchanged.

**Search metadata:** titles are unchanged. Descriptions apply to the meta description, og:description and twitter:description.

| Page | Title | Description |
|---|---|---|
| `/` | "Milwaukee AI Consulting & Custom AI Development \| The Bayes Group" | "AI consulting, custom development and AI operations in Milwaukee and across the US: we build AI systems and help you track, govern and cut AI spend." |
| `/services` | "AI Consulting Services \| The Bayes Group" | "Fractional AI leadership, AI FinOps and governance, agentic AI engineering and Posterra implementation, plus AI training for your teams." |
| `/engagements` | "AI Consulting Engagements for SMBs and Enterprise \| The Bayes Group" | "Ways to work with The Bayes Group: workshops and assessments to start, accelerators to build, and monthly leadership and operations to run." |
| new Phase 3 pages | see `PAGES` in `src/seo.ts` | one sentence each |
| all others | unchanged | unchanged |

The JSON-LD Organization/ProfessionalService description uses the `/` description. `knowsAbout` ends with "AI operations" and "AI cost management".

The contact email is info@thebayesgroup.com everywhere.
