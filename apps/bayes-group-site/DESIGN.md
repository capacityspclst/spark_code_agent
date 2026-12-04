# DESIGN.md: The Bayes Group marketing site (prerendered static)

Current-state page spec, rewritten for Phase 2 of the website transformation (2026-12, branch `bayes-transformation`).
- **Brand and design system** (colour, type, tokens, components, motifs, motion, accessibility rules): `docs/brand-and-design-system.md`.
- **Plan, claims register and decisions:** `docs/website-transformation-plan.md`.

Phase 2 changed the look of every page, rebuilt Home, and introduced the grouped header and footer. Page content outside Home is unchanged until Phases 3 to 5.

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
- Capability tiles → `/services#…`; **All services** → `/services`.
- Posterra showcase → live demo (new tab), GitHub (new tab), **More about Posterra** (`/products`), **Have us run it for you** (`/services#ai-operations`), **Talk about implementation** (`/contact`).
- Header Services disclosure → All services, AI Operations, Custom Development, AI Enablement, Engagements, How we build.
- Footer → every section, the Posterra demo and source.

## Pages
- `/`, `/services`, `/products` (Posterra; labelled "Posterra" in navigation, URL unchanged until Phase 4), `/systems` ("How we build"), `/training`, `/engagements`, `/about`, `/contact`, `/insights` and three articles, `404.html`.
- `sitemap.xml` (12 URLs) and `robots.txt`.

## Home (`/`)
Section letters follow the brief. Content lives in `src/content/home.ts`; the page is `src/pages/HomePage.tsx`.

| | Section | Surface | Contents |
|---|---|---|---|
| A | Hero | Navy | Eyebrow "Evidence. Engineering. Impact.", h1 "AI that works. Evidence that proves it.", value proposition, two buttons, the evidence-update chart in an instrument frame with a text legend and caption |
| B | Credibility | White panel overlapping the hero | Four founder credentials (35 US patents, MS Data Science, FinTech and manufacturing leadership, Posterra), with "These are the credentials of our founder, John Platais." |
| C | Outcomes | White | Eight outcome links, each naming the service that delivers it |
| D | Capabilities | Cloud | Bento: AI Operations (feature tile, Posterra savings screenshot), Custom Development (network illustration from 768px), AI Enablement, Training |
| E | Posterra showcase | Navy, `id="posterra"` | Tag, h2, subtitle, description, demo and GitHub buttons, three text links, ledger screenshot in a screen frame, five pillars (Build, Connect, Observe, Govern, Optimize), a flow diagram, and the boundary note |
| F | Past work | White | Three real systems from the founder's work, organizations not named: problem, system, how it is sustained |
| G | Method | Cloud | Eyebrow "How we work": six steps (Assess → Improve) and what runs through every stage |
| H | Collaboration | White | What people bring and what AI brings, around the collaboration loop |
| I | Founder | Cloud | Portrait, role, two paragraphs, link to About |
| J | Insights | White | Three latest articles |
| K | Closing | Navy-deep | "Let's turn your AI opportunity into something that works.", Book a consultation, three other paths |

**Edge states**
- Long words wrap (`overflow-wrap: anywhere`); grid children have `min-width: 0`.
- Images reserve their box through width and height attributes. A failed screenshot keeps its frame and shows its alt.
- With reduced motion the chart shows complete, with no animation.
- Nothing scrolls sideways at 390px.

## Header and footer
- **Header:** wordmark; Services (link plus a disclosure button for its pages), Posterra, Training, Insights, About; **Book a consultation**. Desktop from 1100px; below that, the Menu button and panel. The active section has an amber underline.
- **Footer:** brand column (wordmark, "AI enablement, training, custom development and AI operations.", location line, email), then Services, Posterra and Company groups, then the copyright and "Evidence. Engineering. Impact."

## Other pages (look changed, content unchanged)
- **Services:** four sections (AI Enablement, Training, Custom Development, AI Operations). Each shows a brand illustration in the media slot; AI Operations shows the Posterra ledger screenshot there.
- **Products:** Posterra introduction, audiences, what's inside, gallery, Runs where you do, CTA. Rebuilt in Phase 4.
- **About:** the "Leadership" eyebrow above Founder. The generated office photo is gone.
- **Training:** the banner photo is replaced by the data-grid motif; the catalog has a visually hidden h2.
- **Engagements, Contact:** generated photos removed. The Enterprise tier is still marked Premium.

## Accessibility
See `docs/brand-and-design-system.md` section 8. Page-specific:
- Home has one h1 and ten h2 sections, in the order above. Pillars in the showcase are h4 under a visually hidden h3.
- "Learn more" links are named "Learn more about {service}".
- Header submenu links are named by their label and described by their one-line description.
- Banned words in UI copy, alt text, titles and descriptions: "example", "examples", "illustrative". The article bodies are exempt.

## Content kept from earlier changes

**AI Operations section**
- Eyebrow "Run and govern"; title "AI Operations".
- Typical engagement: "2 to 4 weeks to set up, then optional monthly management".
- Intro: "See, control and cut what your organization spends on AI. We find every AI tool, agent and API key in use, put an owner and a budget on each, and keep sensitive data out of prompts. We run it on Posterra, our open-source control plane, or on the tools you already have."
- Items, in this order:

| Item | Description |
|---|---|
| AI inventory and ownership | "We find every AI tool, agent and API key in use, sanctioned or not, and give each one an owner." |
| AI spend tracking and chargeback | "One monthly report of every AI cost, from seats and add-ons to API calls and GPUs, charged to the teams that use them." |
| Data-protection policies | "Rules that block or redact customer data before a model ever sees the prompt." |
| Cost reduction | "We shadow-test cheaper or local models on real calls and switch only when the answers hold up." |
| Compliance evidence | "Evidence for the EU AI Act, ISO/IEC 42001 and the NIST AI RMF, drawn from what actually ran." |
| Setup or ongoing management | "A one-time setup that hands the dashboards and runbooks to your team, or a monthly managed service with a spend review each month." |

**Contact topics:** AI Enablement, Training, Custom Development, AI Operations, Not sure yet.

**Insights:** the last paragraph of "where-does-your-ai-money-go" is exactly the text given in the task, with the links [Posterra](/products), [AI Operations](/services#ai-operations) and [book a consultation](/contact). All other article text is unchanged.

**Search metadata:** titles are unchanged. Descriptions apply to the meta description, og:description and twitter:description.

| Page | Title | Description |
|---|---|---|
| `/` | "Milwaukee AI Consulting & Custom AI Development \| The Bayes Group" | "AI consulting, custom development and AI operations in Milwaukee and across the US: we build AI systems and help you track, govern and cut AI spend." |
| `/services` | "AI Consulting Services \| The Bayes Group" | "AI enablement, team training, custom AI development and AI operations that deliver measurable results for your business." |
| all others | unchanged | unchanged |

The JSON-LD Organization/ProfessionalService description uses the `/` description. `knowsAbout` ends with "AI operations" and "AI cost management".

The contact email is info@thebayesgroup.com everywhere.
