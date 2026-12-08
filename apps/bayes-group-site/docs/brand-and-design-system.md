# The Bayes Group: brand and design system

Status: Phase 2 of the website transformation (2026-12). This document is the reference for colour, type, layout, components, motifs, motion and accessibility. Page-level specs (what each page shows) are in `DESIGN.md`. The source of truth for values is `src/styles/theme.css`, mirrored in `src/theme/tokens.ts`. If this document and the CSS disagree, the CSS wins: fix this document.

## 1. Brand position

**Line:** Evidence. Engineering. Impact.
**Personality:** a senior practitioner, not an agency. Precise, calm, specific. It shows the work instead of describing it.

**Visual idea:** Bayesian updating. A wide prior, evidence arriving, a sharper posterior. The hero chart, the bell-curve motifs and the method loop all come from that idea. Use it as structure, not decoration: every motif either explains something or stays faint.

**Brand family:** The Bayes Group and Posterra share one palette, so the product and the company read as one house. Midnight navy is the ground, scientific indigo is the action colour on light surfaces, amber is the accent.

**What we never do**
- Stock or AI-generated photos of people, offices or meetings. Real screenshots, real founder photos and original SVG motifs only.
- Fabricated logos, testimonials, client counts or percentages. Credentials belong to the founder and are said to be his.
- Glowing brains, robots, circuit boards, neon gradients.
- Amber text on white (2.63:1).

## 2. Colour

### Brand primitives

| Token | Hex | Use |
|---|---|---|
| `--brand-navy` | `#10182F` | Dark sections, headings, primary text on amber |
| `--brand-navy-deep` | `#0B1124` | Footer, closing band |
| `--brand-navy-raised` | `#172241` | Panels and cards on navy |
| `--brand-indigo` | `#2A3A8C` | Primary buttons, links, focus ring on light |
| `--brand-indigo-hover` | `#1F2C6E` | Hover for the above |
| `--brand-indigo-tint` | `#E9ECF8` | Icon tiles, chips on light |
| `--brand-indigo-on-dark` | `#A8B5F0` | Lines and secondary marks on navy |
| `--brand-amber` | `#D4931C` | Accent: primary button on navy, eyebrow rule, chart posterior. Never text on light |
| `--brand-amber-on-dark` | `#F0B54A` | Amber text and links on navy, focus ring on navy |
| `--brand-amber-text` | `#8F5B00` | The rare case where amber must be text on light |
| `--brand-cloud` | `#F6F7FC` | Alternate light section background |
| `--brand-slate` | `#64748B` | Decorative strokes only (4.45:1 on cloud: not for text) |
| `--brand-white` | `#FFFFFF` | Page background |

### Semantic tokens
Write components against these, not the primitives: `--color-text` `#1C2436`, `--color-heading`, `--color-muted` `#5A677D`, `--color-muted-on-dark` `#AEB8CF`, `--color-bg`, `--color-bg-alt`, `--color-bg-dark`, `--color-link(-hover|-on-dark)`, `--color-action(-hover|-on-dark|-on-dark-hover)`, `--color-border` `#E2E5EF`, `--color-border-strong` `#C9CEDD`, `--color-border-on-dark`, `--color-input-border` `#75809A`, `--color-error` `#B42318`, `--color-success` `#146C43` on `--color-success-bg` `#E8F5EE`.

**Legacy aliases.** `--color-navy`, `--color-accent`, `--color-accent-light`, `--color-surface-teal`, `--color-hairline`, `--shadow-card` and others from the pre-2026-12 site are kept as aliases so un-rebuilt pages pick up the new palette. Do not use them in new code. Phases 3 to 5 remove them as each page is rebuilt.

### Contrast pairs (WCAG 2.2)

Text needs 4.5:1 (3:1 at 24px, or 18.66px bold). UI boundaries and meaningful graphics need 3:1.

| Foreground | Background | Ratio | Use |
|---|---|---|---|
| `#1C2436` text | `#FFFFFF` / `#F6F7FC` | 15.5 / 14.5 | Body |
| `#10182F` navy | `#FFFFFF` / `#F6F7FC` | 17.6 / 16.4 | Headings |
| `#5A677D` muted | `#FFFFFF` / `#F6F7FC` | 5.7 / 5.4 | Secondary text, meta, captions |
| `#2A3A8C` indigo | `#FFFFFF` / `#F6F7FC` / `#E9ECF8` | 10.1 / 9.4 / 8.6 | Links, eyebrows, icons in tiles |
| `#1F2C6E` indigo hover | `#FFFFFF` | 12.8 | Link and button hover |
| `#FFFFFF` | `#2A3A8C` | 10.1 | Primary button label |
| `#8F5B00` amber text | `#FFFFFF` / `#F6F7FC` | 5.7 / 5.4 | Rare amber text on light |
| `#FFFFFF` | `#10182F` / `#0B1124` / `#172241` | 17.6 / 18.8 / 15.7 | Text on navy |
| `#AEB8CF` muted on dark | `#10182F` / `#0B1124` / `#172241` | 8.8 / 9.4 / 7.9 | Secondary text on navy |
| `#F0B54A` amber on dark | `#10182F` / `#0B1124` / `#172241` | 9.6 / 10.2 / 8.5 | Eyebrows, links, footer headings, focus ring on navy |
| `#A8B5F0` indigo on dark | `#10182F` | 8.8 | Chart lines, motif strokes |
| `#10182F` | `#D4931C` / `#F0B54A` | 6.7 / 9.6 | Primary button on navy, and its hover |
| `#75809A` input border | `#FFFFFF` | 4.0 | Form control boundary (UI) |
| `#B42318` error | `#FFFFFF` | 6.6 | Error text and invalid border |
| `#146C43` success | `#E8F5EE` | 5.8 | Success banner |

**Pairs that fail, and are therefore banned as text:** amber `#D4931C` on white (2.6), slate `#64748B` on cloud (4.45). `#C9CEDD` (`--color-border-strong`, 1.6:1) is used only where a text label carries the meaning: the secondary button border and card hover borders.

`__tests__/acceptance/theme.test.ts` checks the key text colours.

## 3. Typography

- **Inter** (variable, latin subset, 48 KB), self-hosted from `/fonts/inter-latin-wght.woff2` under the SIL OFL (`/fonts/Inter-OFL.txt`). Preloaded in `index.html`, `font-display: swap`, cached 30 days (`public/_headers`). No third-party font requests.
- **Monospace** (system stack) for eyebrows, tags, footer headings, chart labels and technical lines such as "Built on ...".
- **Serif** (system stack) only in the wordmark, for continuity with the existing logo.

| Token | Size | Notes |
|---|---|---|
| `--text-hero` | 38 → 68px | Home h1 only. Weight 750, tracking -0.025em |
| `--text-h1` | 34 → 52px | Page h1 |
| `--text-display` | 32 → 52px | Large section statements |
| `--text-h2` | 28 → 42px | Section headings |
| `--text-h3` | 19 → 22px | Card and step titles, weight 600 |
| `--text-lead` | 18 → 21px | Intros under headings |
| `--text-body` | 17px | Line height 1.6, measure about 70ch |
| `--text-small` | 15px | Meta, captions |
| `--text-eyebrow` / `--text-xs` | 13px | Mono, uppercase, tracking 0.12em |

Sizes scale fluidly with `clamp()` between 390px and 1440px viewports. Headings use negative tracking. Body text never goes below 15px.

**Eyebrow pattern.** A mono, uppercase label in indigo (amber-on-dark on navy), preceded by an 18 × 2px amber rule. One per section, above the h2.

## 4. Space, layout and shape

- **Space scale (4px base, in rem):** `--space-1` 4 · 2 8 · 3 12 · 4 16 · 5 24 · 6 32 · 7 48 · 8 64 · 9 80 · 10 96 · 11 128 (px at the default 16px root).
- **Section rhythm:** `--section-y` = 64px on phones up to 112px at 1440px (`7rem`, so it keeps growing with the root on wider screens).
- **Container:** 1200px up to a 1440px screen, then 84% of the screen, at most 100rem (`--container: clamp(75rem, 84vw, 100rem)`): about 1610px of content on a 1920px screen and 2000px on a 2560px screen. Wide 1320px, narrow 760px. Gutter 20px → 48px (`--gutter`).
- **Wide screens:** the root font size grows from 16px at 1440px to 20px at 2560px (`html { font-size: clamp(100%, 0.679rem + 0.357vw, 125%) }`). Type, space and the container are in rem, so the whole layout scales together instead of leaving empty margins. Below 1440px nothing changes. Sections that are only a heading and text split into two columns from 1024px (heading left, text right: Why Posterra, Our mission), and the About founder card puts the portrait and credentials beside the bio. Long-form articles keep their reading column.
- **Breakpoints:** sm 600, md 768, lg 1024, xl 1280. The desktop nav shows from 1200px (the header needs that much room for seven sections and the CTA; 1100px before Free tools was added on 2026-12-08); below it, the Menu button.
- **Radii:** restrained. 2px for small marks, 4px buttons and inputs, 8px cards and screenshots, 12px large panels and photos. No pill-shaped cards. Pills only for tags.
- **Elevation:** `--shadow-1` resting card, `--shadow-2` hover and raised panels, `--shadow-3` overlays (submenus). On navy, depth comes from `--brand-navy-raised` panels and a 1px `--color-border-on-dark` border, not shadows.
- **Layers:** `--z-header` 50, `--z-menu` 60, `--z-skip` 100.

**Section backgrounds alternate** white → cloud → white, with navy for the hero, the Posterra showcase and the closing band. Never put two navy sections next to each other.

## 5. Components

All components live in `src/styles/global.css` (sections are numbered in the file). No `style=` props anywhere: the Content-Security-Policy has no `'unsafe-inline'`.

**Buttons** (`.btn` + variant; min-height 48px, header 44px; radius 4px; weight 600)

| Variant | Surface | Look |
|---|---|---|
| `.btn-primary` | Light | Indigo fill, white label, darker indigo on hover |
| `.btn-secondary` | Light | White fill, navy label, `--color-border-strong` border, navy border on hover |
| `.btn-accent` | Navy | Amber fill, navy label. One per view: the main action on a dark band |
| `.btn-ghost-dark` | Navy | Transparent, white label, 45% white border |

States: hover (colour change), active (1px press), focus-visible (3px ring, 2px offset), never disabled except the form's disabled state.

**Text link** (`.text-link`): semibold, indigo, trailing arrow that moves 4px on hover. Min-height 44px. For "Learn more" links, add a visually hidden suffix: "Learn more<span class="visually-hidden"> about AI Operations</span>".

**Cards** (`.card`): white, 1px `--color-border`, radius 8px, `--shadow-1`. Hover raises to `--shadow-2` with a stronger border. Linked cards are whole-card links with one accessible name.

**Bento** (`.bento`, Home capabilities): a 12-column grid at 1024px+. The AI Operations tile is the feature tile with a real Posterra screenshot. The Agentic AI Engineering tile carries the Agentic scene (`HeroArt name="agentic" reveal`) from 768px; it builds when scrolled into view.

**Icon tile** (`.icon-tile`): 48px square, indigo tint, indigo 24px line icon, `aria-hidden`.

**Tags** (`.tag`, `.tag-list li`): mono, 13px, indigo on indigo tint (amber-on-dark variant `.tag-on-dark` on navy).

**Screen frame** (`.screen-frame`): a raised navy frame with three dots around a product screenshot. Used only for real Posterra screenshots.

**Header:** sticky, white, hairline bottom border, shadow once scrolled. The wordmark leads it: serif at weight 800 (the heaviest face available), 28px (24px from 1200 to 1279px where the full menu first appears, with 8px link padding there, 22px on phones, 19px under 360px) with the mark scaled to match, clearly larger than the 16px menu items. Desktop: wordmark, seven sections (Solutions, Services, Posterra, Free tools, Training, Insights, About), the "Book a consultation" button. Sections with pages (Services) get a disclosure: the label is a real link, and a separate chevron button (`aria-expanded`, `aria-controls`, visually hidden "Services pages") opens a list. With a mouse the list also opens on hover, after a 120ms rest so sweeping across the bar opens nothing, and closes 250ms after the pointer leaves. An invisible bridge covers the gap between the bar and the list. Opening one list closes any other, and a click on the chevron of a hovered list keeps it open. Touch and keyboard use the button only. Each link is named by its label, with its one-line description as `aria-describedby`. Escape closes and returns focus to the button; so do a click outside and focus leaving the menu. There is no `role="menu"`: this is navigation, not an application menu. Phones: a Menu button opens a panel with the sections, the nested pages and the consultation button.

**Footer:** navy-deep. Brand column (wordmark, line, location, email), then a nav with three groups, Services, Posterra and Company, each under a mono amber heading. External links (demo, GitHub) open in a new tab and say so.

**Form controls** (`.form-control`): 48px min height, 1.5px `--color-input-border`, radius 4px. Focus: indigo border plus the focus ring. Invalid: red border, set only through `aria-invalid="true"`, with a text message.

**Posterra tabs** (`.posterra-nav`): one row in each Posterra hero. On narrow phones it scrolls sideways rather than wrapping, with no visible scrollbar, and the current tab (amber underline) is scrolled into view on load.

**Starter kit builder** (`/posterra/starter-kits`): a three-step form. The `.kit-notice` (amber left rule) says "For demonstration only" before step 1. The three steps sit in one left-aligned column, each headed by a numbered disc and split by hairlines, with no section bands between them. From 1024px the `.kit-preview` panel (the flow's four steps and the instructions as they are typed) is pinned beside all three steps; on smaller screens it follows step 2. Step 1 is a list of `.kit-choice` radio rows (name and summary side by side from 768px, indigo border when chosen). Step 3 asks for an email and an unticked acknowledgement checkbox, and keeps the optional news box unticked. Errors use the form-control rules above. The kit is built in the browser; only the email, the kit's id and the two choices go to the Worker.

**Skill builder** (`/tools/skill-builder`): the starter kit layout (`.kit-*`) with four steps: the AI tool, a starting point, the description (fieldset groups with floated legends, split by dashed rules) and the download. The `.kit-notice` says "Read every skill before you install it" before step 1. From 1024px the `.skill-panel` is pinned beside the steps and scrolls on its own: the check counts (red to fix, amber to improve, green passed; grey at zero), the open checks with fixes first, the passed checks behind a disclosure, then the SKILL.md as it is written. Fixes block the download. Below the form, the install steps for the chosen tool, the five principles and the terms. `/tools` lists the free tools as two `.tool-card`s (from `FREE_TOOLS` in `src/content/tools.ts`); the Home page shows the same cards in a "Free tools" section after How we help. The skill builder ends with "Questions about AI skills" (`.skill-faq`, `SKILL_FAQ`), a two-column `dl` of cards from 768px.

**Try it first band** (`.try-free`): a short cloud band after "How to start" on a service page whose `tryFree` is set in `src/content/portfolio.ts` (Agentic AI Engineering today): eyebrow, h2, one line, then text links to the free tools; two columns from 768px.

## 6. Motifs and illustration

All motifs are original inline SVG in `src/components/Motifs.tsx`, coloured from `THEME`, `aria-hidden="true"`, `focusable="false"`. Any meaning is in nearby text.

| Motif | Where | What it shows |
|---|---|---|
| `EvidenceUpdateChart` | Home hero, service art | Dashed prior, 12 evidence dots, amber posterior with its mean. Curves come from `gaussianPath()`, so they are real normal densities |
| `BellCurveMotif` | Dark bands | Faint overlapping curves |
| `DataGridMotif` | Page bands, Training banner | 32px grid with node dots, 8 to 14% opacity |
| `CollaborationLoop` | Home collaboration, Training art | Two loops, people (indigo) and AI (amber), meeting at one point |
| `NetworkGraph` | Not used since 2026-12-07 (the Home tile now uses the Agentic scene) | Systems joined through one orchestrating hub |
| `BellCurveIllustration` | 404 page | Small prior and posterior |
| `ArchitectureDiagram` | Systems page | The reference architecture, light and dark palettes |
| `HeroArt` (`src/components/Illustrations.tsx`) | Home Agentic AI Engineering tile (with `reveal`); page headers: Services, Fractional AI Leadership, Agentic AI Engineering, Engagements, Industries, Solutions, Insights, Training, About | One scene per page on the navy instrument panel: four service lines around one hub; value/effort matrix and roadmap; documents to agent to systems with a human approval step; Start/Build/Run steps; five sectors around one method; tangled inputs to one clear choice; report, trend and a closer look; lead, core and specialists; one learning path, three rooms. Beside the text from 768px, hidden on phones |
| `IndustryArt` | Industries, under each industry's introduction | Light scenes: plant to forecast with a maintenance flag; documents, shield and risk bars; inbox to agent to client folders; stocked shelves and a demand forecast; storefront and a laptop trend |

**Illustration rules.** Indigo line work, amber for the one thing that matters in each scene, rounded cards with bars standing in for text. No words, people, robots, brains or circuit boards. Decorative (`aria-hidden`); the meaning is in the page text.

**Engagements timeline.** Indicative durations from `TIMELINE` in `src/content/engagements.ts`, drawn as SVG bars (the CSP forbids style attributes): 0 to 8 weeks fill 80% of the track, the rest is "ongoing"; solid to the shortest duration, tinted to the longest; monthly work as month blocks fading out; "scoped with you" as a dashed outline. Stage colours: Start indigo, Build amber, Run navy.

**Research figures.** Each finding on `/insights` shows its published numbers as a small figure under the finding (`figure` in `src/content/research.ts`, drawn by `src/components/ResearchFigure.tsx`). Only numbers the finding's own text already states; a test checks every figure against that text. Form follows the data: one ratio is a meter, several are a bar list on one 0 to 100% scale (Microsoft's 15x growth is indexed to a year earlier = 1x), the EU AI Act is a dated list, the NIST AI RMF is its four functions. Colour is emphasis, not categories: the bar the finding is about in indigo (`#2A3A8C`), context bars a lighter indigo (`#8A96D4`), white tracks on a cloud panel. Bars are 12px, square at the baseline and 4px rounded at the data end, SVG rects with percentage widths (no style attributes). Every value is printed as text next to its bar, so nothing depends on colour, hover or a legend (one series per figure); the bars are `aria-hidden`.

**Article diagrams.** Each article opens, under the byline, with a light diagram of its method read left to right (`ArticleArt` in `Illustrations.tsx`, 720 x 250): baseline, decision rule, pilot, decision (ROI); every source through one gateway into a ledger by team under budget (AI spend); approved tools into a one-page, five-part policy with an owner (AI policy); a skill folder with three steps and a safety shield, feeding three AI tools that each accept it (AI skill). Same rules as the other illustrations: no text, indigo line work, one amber focal point. A new article needs a scene; a test fails without one.

**Posterra pillars.** On `/posterra/capabilities` each pillar shows a console screenshot beside its summary (`PILLAR_SHOTS` in `src/content/posterra.ts`: Observe = AI usage, Govern = policies, Optimize = savings), from the same December 2026 set as the gallery, with its gallery caption. Build and Connect have no console screen yet, so they get a light illustration (`PillarArt`) instead; replace it with a screenshot when Posterra Studio or the gateway has one.

**Share cards.** 1200 × 630 PNGs in `public/images/`, chosen per page by `ogImageFor()` in `src/seo.ts`: `og-card.png` by default, `og-skill-builder.png` for `/tools`, `/tools/skill-builder` and the skill article, `og-starter-kits.png` for `/posterra/starter-kits`. Navy grid, the wordmark, an amber mono eyebrow, an Inter 800 headline, the domain and city at the foot, and one drawing on the right (bell curves, a SKILL.md card, the agent flow). Rendered from HTML with the site fonts; no photos or people.

**Photography.** Only the founder portrait (real, 600 × 600 with a 320 × 320 variant) and real Posterra screenshots (1300 × 813, dated filenames). Every image has width and height attributes, `loading="lazy"` below the fold and `decoding="async"`.

## 7. Motion

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | 150ms | Hover, colour, small transforms |
| `--dur-medium` | 300ms | Nav underline, menus |
| `--dur-slow` | 900ms | Fades in the hero chart |
| `--dur-draw` | 1800ms | The hero posterior drawing in |
| `--ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Default |
| `--ease-emphasized` | `cubic-bezier(0.3, 0, 0, 1)` | Larger moves |

The hero chart animates once on load: the prior fades in, the evidence dots arrive one by one, the posterior draws. The page-header illustrations use the same language (`ha-*` classes in `global.css`): each scene builds once on load in story order (cards rise in, lines draw themselves, bars grow from their base, the amber focal point arrives last with a small pop), in under three seconds. Article diagrams play the same way on load. The industry illustrations, the Posterra pillar illustrations, the research figures (bars grow from the baseline, row by row) and the Engagements timeline do the same when they scroll into view (`useReveal`); if they are already on screen at load they stay still rather than flash. Keyframes are written so the final state is the default (`animation-fill-mode: backwards`). Under `prefers-reduced-motion: reduce`, every animation and transition is off and the chart is shown complete. Nothing loops, nothing parallaxes, nothing autoplays.

## 8. Accessibility rules

Target: WCAG 2.2 AA on every page. Phase 2 checks: axe-core shows 0 violations on 11 routes at 1440, 768 and 390px, with no horizontal overflow.

- One h1 per page. Heading levels never skip (a visually hidden h3 is used where a design shows h4 items directly under an h2).
- Landmarks: skip link, header, `nav "Main"`, `main#main` (focused on route change), `nav "Footer"`, footer.
- Every section is a `<section aria-labelledby>` pointing at its heading.
- Focus is always visible: a 3px indigo ring on light, amber-on-dark on navy, with a 2px offset.
- Touch targets are at least 44 × 44px.
- Links inside paragraphs are underlined. The active nav section has an amber underline, not only a colour.
- New-tab links have `rel="noopener noreferrer"` and a visually hidden "(opens in a new tab)".
- SVG motifs are `aria-hidden`. Charts that carry meaning have a text legend and caption.
- No text in images. Screenshot alts say what the screen shows.
- Banned words in UI copy, alts and titles: "example", "examples", "illustrative", "placeholder". (Insight article bodies are exempt.)

## 9. Voice (short form)

The full guide arrives in Phase 6. Until then:

- Use "we" for the firm. Credentials are John Platais's, and the copy says so.
- Use plain verbs with specific nouns: "one monthly bill charged to teams", not "unlock value".
- Make no promise the firm cannot keep alone: no response times, staffing levels or guarantees unless John has approved them (see the claims register in `docs/website-transformation-plan.md`).
- Name employers and clients only with permission. Past work is described by industry and system.

## 10. Changing the system

1. Change the token in `theme.css` and its mirror in `tokens.ts`.
2. Check contrast for every pair it appears in, and update section 2.
3. Run the acceptance tests (`theme.test.ts`, `home-redesign-2026.test.ts`) and the screenshot and axe pass at 1440, 768 and 390px.
4. Record the change in this document and in the repo changelog.
