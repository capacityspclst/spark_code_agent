# DESIGN.md: The Bayes Group marketing site (prerendered static)

> **Leadership**

> **Scope of the current change:** a Products page at `/products` presents Posterra, and the menu gains "Products".
> - `NAV_LINKS` order: Services, **Products**, Systems, Training, Engagements, About, Contact. This order applies to the desktop menu, the phone Menu panel and the footer. The current item has `aria-current="page"`.
> - The header stays on one row from 1024px to 1440px. The desktop nav now starts at **1200px**. From 1024px to 1199px the header shows the logo, **Book a consultation** and the **Menu** button on one row. Text sizes do not change, and there are no dropdowns.
> - New: title "Products | The Bayes Group", a meta description and og:description, canonical `https://thebayesgroup.com/products`, `dist/products/index.html`, and a sitemap entry (8 pages).
> - Home Posterra panel: a text link **More about Posterra** to `/products` sits next to **View Posterra on GitHub**. Nothing else on Home changes.
> - The firm voice is "we". The founder's employers are never named.
>
> Layout, tokens, photos and all other copy stay as they are.

## Users and goal
**Users:** owners, operations leaders and technical managers at small and medium-sized businesses (first), plus enterprise leaders buying a premium program. They arrive from referrals, search or shared links, often on a phone, and they distrust AI hype. On `/products`, IT, security and finance leads evaluate Posterra.

**The one job:** see within a minute that a credentialed, senior data scientist builds specific, observable, sustainable AI systems at the right size for them, then book a consultation.

**Success feels like:**
- "They have built this before, and here is the code."
- "Posterra solves my AI sprawl, and I can talk to the people who built it."

Pages render complete with no flash. The visitor's email app opens with the message ready to send.

## Primary flow
1. Land on Home (`/`). The hero shows the h1, the value proposition, **Book a consultation** and **See how we build**.
2. Press **Book a consultation** (hero, header, Menu panel or any CTA band). This opens `/contact`, scrolls to the top and moves focus to `<main>`.
3. Fill in **Name**, **Email** and **Message**. **Company**, **Company size** and **What can we help with?** are optional.
4. Press **Send message**. On a valid form:
   - The browser navigates once to `mailto:info@thebayesgroup.com?subject=…&body=…`.
   - The form clears, and a focused green banner reads: "Your email app should open with your message ready to send. If it didn't, email us at info@thebayesgroup.com."

On an invalid form, nothing opens and the field errors show.

**Secondary paths**
- Home → What we build → **More about Posterra** → `/products` → **Talk to us about Posterra** → `/contact`.
- `/products` → **View Posterra on GitHub** opens the repository in a new tab.
- Header **Products** → `/products` → closing CTA band **Book a consultation** → `/contact`.
- **See how we build** → `/systems` → **Book a consultation**.
- Who we serve → `/engagements` → a tier button → `/contact`.

The header (all seven links, or the Menu button below 1200px) and the CTA are on every page. The footer reaches every page, so no page is a dead end.

## Screens and states
**Static site**
- There is no data loading or spinner. React hydrates the prerendered HTML.
- Long words wrap with `overflow-wrap:anywhere`.
- Every image reserves its space with width and height. A failed image shows its alt text inside its bordered box.

**Pages:** `/`, `/services`, `/products`, `/systems`, `/training`, `/engagements`, `/about`, `/contact` and `404.html`. Also built: `sitemap.xml` (8 pages) and `robots.txt`.

**Navigation states (as now):**
- A route change scrolls to the top and focuses main.
- Hash targets use `scroll-margin-top:96px`.
- The header gets `.is-scrolled` when `scrollY > 0`.
- The Menu panel lists all seven links plus **Book a consultation**.

**Products page (in order, background in brackets)**
1. Page band [navy]: eyebrow, h1, lead. Same markup as About and Contact.
2. `<section id="posterra">` [white]: text column with the tag, h2, subtitle, two paragraphs and two buttons; ledger screenshot.
3. Audience cards [pale `#F2F7F7`]: two white cards in the site card style, each with an h3 and a check-icon list (Home highlights markup).
4. What's inside [white]: eyebrow, h2, then three hairline-bordered cards (Build, See, Govern). Each item is `<strong>Name</strong>` followed by a space and one sentence; items are 16px apart.
5. A look inside [white, 1px hairline top border on the section]: h2 and two figures with figcaptions.
6. Runs where you do [pale]: h2, one sentence, mono "Built on" line. Centered, max-width 720px.
7. Closing CTA band [navy-deep]: the shared `CtaBand` component, identical to the Systems page.

**Products edge states**
- Long item sentences wrap.
- The "Built on" line wraps between words.
- The GitHub URL is never shown as text.
- Lazy images keep their reserved ratio before they load.

**Home section 7:** as now, plus the **More about Posterra** link.

**Contact form states (as now)**
- Error messages, shown on blur and on submit:
  - "Please enter your name."
  - "Please enter a valid email address."
  - "Please enter a message."
- Focus moves to the first invalid field.
- The submit button is never disabled.

**Not found:** h1 "Page not found", **Back to home**, **View services**.

## Layout
**Global**
- Container max-width 1200px; side padding 24px (phone) / 40px (≥1024px).
- `html, body { overflow-x:hidden }`. Grid children get `min-width:0`; images get `max-width:100%`.
- Breakpoints: <768 phone, 768–1023 tablet, ≥1024 desktop, ≥1200 desktop nav.
- Section padding 64px (phone) / 96px (desktop). Eyebrow 12px above the h2; h2 48px above the content.

**Header:** one row, `flex-wrap:nowrap`.
- Below 1200px: logo, **Book a consultation** (≥768px) and **Menu**.
- ≥1200px: logo, seven links (`white-space:nowrap`, 24px gap) and the button. The Menu button hides at the same breakpoint.

**Products, phone (390px)**
- Single column throughout.
- Intro buttons are full width and 12px apart. The screenshot sits 32px below the buttons.
- Cards stack 24px apart. Figures stack 32px apart.

**Products, desktop (1280px)**
- Intro grid: `minmax(0,5fr) minmax(0,7fr)`, gap 48px, `align-items:center`. Text on the left, ledger screenshot on the right. Paragraphs max 62ch.
- Intro text gaps: tag, 12px, h2, 4px, subtitle, 16px, paragraphs (16px apart), 24px, buttons (16px apart).
- Audience: 2 columns from 768px, gap 32px, card padding 32px (24px on phone).
- What's inside: 3 columns from 1024px, gap 32px.
- Gallery: 2 columns from 1024px, gap 32px, `align-items:start`. Figcaption 12px below each image.
- Gallery images: `width:100%; height:auto; border:1px solid var(--color-hairline); border-radius:var(--radius-md); display:block`.

Other pages are as now. Nothing scrolls sideways at 390px.

## Design tokens
**Approach:** plain CSS. Tokens live in `src/styles/theme.css` (mirrored in `src/theme/tokens.ts`). Component classes live in `global.css`. Fonts are system fonts only. There is no dark theme and no new tokens. No `style=` attributes and no inline scripts (CSP).

```css
:root {
  --color-navy:#0B1F3A; --color-navy-deep:#071528; --color-navy-raised:#102A4C;
  --color-white:#FFFFFF; --color-accent:#1F8A8A; --color-accent-strong:#17696A;
  --color-accent-strong-hover:#115455; --color-accent-light:#5FC4C4;
  --color-text:#2B3645; --color-muted:#556275; --color-muted-on-dark:#B8C4D6;
  --color-surface-teal:#F2F7F7; --color-tile:#E6F2F2; --color-hairline:#E3E8EF;
  --color-input-border:#7A8699; --color-disabled-bg:#E6EBF1;
  --color-error:#B42318; --color-success:#146C43; --color-success-bg:#E8F5EE;
  --font-serif:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;
  --font-sans:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;
  --font-mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
  --text-hero:2.375rem; --text-h1:2.25rem; --text-h2:1.875rem; --text-h3:1.25rem;
  --text-lead:1.1875rem; --text-body:1.0625rem; --text-small:0.875rem; --text-eyebrow:0.8125rem;
  --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px; --space-5:24px;
  --space-6:32px; --space-7:48px; --space-8:64px; --space-9:80px; --space-10:96px;
  --radius-sm:6px; --radius-md:12px; --radius-lg:16px; --radius-pill:999px;
  --shadow-card:0 1px 2px rgba(11,31,58,.06),0 8px 24px rgba(11,31,58,.08);
  --shadow-card-hover:0 2px 4px rgba(11,31,58,.08),0 16px 32px rgba(11,31,58,.12);
  --focus-ring:3px solid var(--color-accent-strong); --header-h:72px;
}
.visually-hidden { position:absolute; width:1px; height:1px; margin:-1px; padding:0;
  overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; border:0; }
```

**Type scale at ≥1024px**
- hero 64/70, h1 48/56, h2 42/50, h3 22/30 (serif 600).
- lead 21, body 18 (line-height 1.6).
- Subtitle: 17px sans, muted.
- Figcaption: 15px, muted.
- Built on line: 14px mono, muted.

**Contrast pairs**

| foreground hex | background hex | use | size (normal, large or ui) |
|---|---|---|---|
| #0B1F3A | #FFFFFF | headings, nav links, card h3s, item names, Posterra h2 | normal |
| #0B1F3A | #F2F7F7 | headings on pale, Runs where you do h2 | normal |
| #2B3645 | #FFFFFF | body, input text, intro paragraphs, card list items, item sentences | normal |
| #2B3645 | #F2F7F7 | body on pale, Runs sentence | normal |
| #556275 | #FFFFFF | muted text, placeholder, Required tag, subtitles, figcaptions | normal |
| #556275 | #F2F7F7 | muted on pale, Built on mono line | normal |
| #556275 | #E6EBF1 | disabled button text | normal |
| #17696A | #FFFFFF | links, eyebrows, secondary button label and border, More about Posterra | normal |
| #17696A | #F2F7F7 | links and eyebrows on pale | normal |
| #17696A | #FFFFFF | check icons, focus ring, focused input border, nav current underline | ui |
| #17696A | #E6F2F2 | Open source tag, icon tiles, secondary button hover | normal |
| #FFFFFF | #17696A | primary button label, step numerals | normal |
| #FFFFFF | #115455 | primary button label hover | normal |
| #1F8A8A | #FFFFFF | diagram arrows, step line | ui |
| #1F8A8A | #F2F7F7 | diagram arrows on pale | ui |
| #1F8A8A | #0B1F3A | diagram arrows on navy | ui |
| #7A8699 | #FFFFFF | form control and filter borders | ui |
| #17696A | #F2F7F7 | focus ring on pale | ui |
| #FFFFFF | #0B1F3A | page-band h1, navy body, selected filter | normal |
| #FFFFFF | #071528 | CTA band, footer text | normal |
| #FFFFFF | #102A4C | dark diagram labels, deliverable cards | normal |
| #FFFFFF | #304158 | hero h1 over photo | large |
| #B8C4D6 | #304158 | hero value prop over photo | normal |
| #5FC4C4 | #304158 | hero eyebrow over photo | normal |
| #B8C4D6 | #0B1F3A | page-band lead | normal |
| #B8C4D6 | #071528 | footer line, copyright | normal |
| #B8C4D6 | #102A4C | capability descriptions | normal |
| #5FC4C4 | #0B1F3A | page-band eyebrow PRODUCTS, links on navy | normal |
| #5FC4C4 | #071528 | footer headings, footer links | normal |
| #5FC4C4 | #102A4C | dark diagram group labels | normal |
| #5FC4C4 | #0B1F3A | focus ring on navy | ui |
| #5FC4C4 | #071528 | focus ring in CTA band and footer | ui |
| #0B1F3A | #5FC4C4 | Premium label | normal |
| #0B1F3A | #FFFFFF | on-dark primary button label | normal |
| #B42318 | #FFFFFF | field error text and icon | normal |
| #B42318 | #FFFFFF | invalid input border | ui |
| #146C43 | #E8F5EE | success banner text, icon and link | normal |

## Components
**General**
- Touch targets are at least 44×44px.
- Focus-visible uses `--focus-ring` with a 2px offset (`#5FC4C4` on navy).
- Transitions are 200ms ease-out.

**Buttons**
- 48px tall, radius 6px.
- Primary: `#17696A`, hover `#115455`, active `translateY(1px)`.
- Secondary: white, 1px `#17696A` border, `#17696A` label, hover `#E6F2F2`.
- No loading or disabled state is used.

**Nav link:** `white-space:nowrap`. The current link has `aria-current="page"` and is styled as now.

**Text link (More about Posterra):** `#17696A`, underlined, hover `#115455`. 44px tall hit area, vertically centered beside the button; it wraps below the button on phones.

**Cards (audience, What's inside)**
- Existing card class: white, 1px `#E3E8EF` border, radius 12px, `--shadow-card`.
- Not interactive, so no hover.

**Check list:** the Home highlights markup. 20px `#17696A` check icon (aria-hidden), 8px gap to the text, 8px between items.

**Figure:** an `<img>` with `loading="lazy"`, width and height, the hairline border and 12px radius, then a `<figcaption>`.

**CtaBand:** a component extracted from the Systems page, keeping its existing texts and its **Book a consultation** link to `/contact`. Systems page output is unchanged.

**Header, page band, form, footer, Posterra panel:** as now.

## Accessibility
- **Landmarks:** skip link, `<header>`, `<nav aria-label="Main">`, `<main id="main" tabIndex=-1>`, `<footer>`.
- **Headings (Products):** in this order, with nothing skipped:
  - h1 "Products"
  - h2 "Posterra"
    - h3 "For builders"
    - h3 "For IT, security and finance"
  - h2 "Build, see and govern in one platform"
    - h3 Build, See, Govern
  - h2 "A look inside"
  - h2 "Runs where you do"
  - the CTA band h2
- **GitHub link:** its accessible name is "View Posterra on GitHub (opens in a new tab)".
- **Images:** the screenshots have the specified alt text. Icons are `aria-hidden`.
- **Keyboard:** tab order follows the visual order. The Menu button is a `<button aria-expanded>` and Escape closes the panel.
- **Not color alone:** the current nav item has an underline. Links in body text are underlined.
- **Motion:** `prefers-reduced-motion` removes transitions and transforms.
- **Language:** `<html lang="en">`.
- **Banned words:** "example", "examples" and "illustrative" must not appear in visible text, aria-labels, alt text, titles or meta descriptions.

## Content and microcopy
**Menu:** Services, Products, Systems, Training, Engagements, About, Contact; button **Book a consultation**.

**Products metadata**
- Title: "Products | The Bayes Group".
- Description and og:description: "Posterra by The Bayes Group: the open-source control plane for all AI use. Build AI agents without code, and see, price and govern every AI call, in one Helm chart."

**Page band:** eyebrow "PRODUCTS", h1 "Products", lead "Software we build, run and release as open source."

**Intro**
- Tag: "Open source · Apache-2.0".
- h2: "Posterra". Subtitle: "The control plane for all AI use".
- Paragraph 1: "Most organizations already use AI in dozens of places: sanctioned chatbots, shadow SaaS apps, scripts calling model APIs directly, and agents built by enthusiastic citizen developers. Few can say what it all costs, who owns which agent, or what data it touches."
- Paragraph 2: "Posterra gives people a safe place to build, and gives IT one place to run all of it."
- Buttons:
  - **View Posterra on GitHub**, linking to `https://github.com/capacityspclst/posterra`, `target="_blank"`, `rel="noopener noreferrer"`, with a visually hidden " (opens in a new tab)".
  - **Talk to us about Posterra**, linking to `/contact`.
- Ledger alt: "Posterra AI ledger: every AI cost charged to a cost center".

**For builders**
1. "Drag-and-drop agents in Posterra Studio, a locked-down Langflow"
2. "Approved components, templates and connectors only"
3. "One gateway key per agent, with models switched behind the scenes"
4. "Local open models, or frontier models where allowed"

**For IT, security and finance**
1. "Every AI app, agent and call in one inventory"
2. "Policies that block or redact sensitive data before a model sees the prompt"
3. "One ledger of every AI cost, charged back to cost centers"
4. "Compliance evidence packs from runtime records, not spreadsheets"

**What's inside:** eyebrow "WHAT'S INSIDE", h2 "Build, see and govern in one platform".

Build:
- **Posterra Studio** "A visual agent builder with single sign-in and an approved catalog."
- **AI gateway** "LiteLLM with model aliases, fallbacks, budgets and keys, for local models and 12 cloud providers."
- **Connector Hub** "Entra ID, ServiceNow, Workday, Salesforce, any REST API or MCP server, as governed tools."

See:
- **AI estate** "Find every AI app people use, sanctioned or not."
- **AI ledger** "One monthly bill with chargeback, GPU cost per token, seats and FOCUS export."
- **Observability** "OpenTelemetry traces, Grafana, Langfuse and alerts."

Govern:
- **Policies** "Rules on Open Policy Agent at the gateway and at connector actions, replayed on past calls before they go live."
- **Agent inventory** "Risk scores, owners, quarterly attestation and a kill switch."
- **Compliance** "Signed evidence packs for the EU AI Act, ISO/IEC 42001 and NIST AI RMF."

**A look inside**
- Figure 1 (`/images/posterra-policies.png`, width 1300, height 730):
  - Alt: "Posterra policies: rules checked before every model call and connector action".
  - Caption: "Policies: block, redact or log, and replay each policy on past calls first."
- Figure 2 (`/images/posterra-savings.png`, width 1300, height 1000):
  - Alt: "Posterra savings: shadow tests of cheaper models on real calls".
  - Caption: "Savings: shadow-test a cheaper or local model on real calls before switching."

**Runs where you do**
- h2: "Runs where you do".
- Text: "One Helm chart. The same chart runs on a laptop, an NVIDIA DGX Spark, or Azure Kubernetes Service and any other Kubernetes cluster."
- Mono line: "Built on Langflow, LiteLLM, Open Policy Agent, Keycloak, OpenTelemetry and Kubernetes".

**CTA band:** the Systems page texts, unchanged.

**Home:** the new link "More about Posterra" next to **View Posterra on GitHub**. All other Home copy is as now.

**Everything else** (About, Contact, footer, other pages) is unchanged.
