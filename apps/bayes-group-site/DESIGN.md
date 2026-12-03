# DESIGN.md: The Bayes Group marketing site (prerendered static)

> **Scope of the current change: a fourth service, AI Operations, and current Posterra screenshots.**
> - **Services page:**
>   - New lead: "Four ways we help, from first strategy and custom systems to running all the AI you already use."
>   - New fourth section `id="ai-operations"` with the eyebrow "Run and govern", six items and an AI spend report screenshot where the other sections show a photo.
> - **Home page:**
>   - New hero value prop.
>   - "Four ways we help" with a fourth pillar, **AI Operations**, in a 2 × 2 grid.
>   - A second text link, **Have us run it for you**, in the Posterra panel.
> - **Products page:** a text link **Have us run it for you** below the Posterra intro button row.
> - **Contact form:** new topic "AI Operations".
> - **Footer:** new link **AI Operations** and a new footer line.
> - **Insights:** the last paragraph of "where-does-your-ai-money-go" is replaced.
> - **Search metadata:** new `/` and `/services` descriptions. `knowsAbout` gains "AI operations" and "AI cost management".
> - **Screenshots:**
>   - Every Posterra screenshot now uses `posterra-ai-ledger-2026-12.png`, `posterra-policies-2026-12.png` and `posterra-savings-2026-12.png`. Each is 1300 × 813 and has `width="1300" height="813"`.
>   - The three older Posterra screenshot files are deleted and referenced nowhere.
> - **New accessible name:** "Learn more about AI Operations".
> - **Unchanged:** the firm voice is "we", and the founder's employers are never named. Layout, tokens, photos, titles, header behavior, the sitemap, the page list and all other copy stay as they are.

## Users and goal
**Users:** owners, operations leaders and technical managers at small and medium-sized businesses (first), plus enterprise leaders. They arrive from search, referrals or shared links, often on a phone, and they distrust AI hype. A growing group already pays for many AI tools and wants that spend under control.

**The one job:** see within a minute two things, then book a consultation:
- a senior data scientist builds specific, measurable AI;
- we can also see, control and cut what they already spend on AI, once or every month.

**Success feels like:**
- "They have built this before, and here is the code."
- "They can tell me where my AI money goes and run it for me."

## Primary flow
1. **Land on Home (`/`).** The hero shows the h1, the value prop, **Book a consultation** and **See how we build**.
2. **Press Book a consultation** (in the hero, header, Menu panel or any CTA band). This opens `/contact`, scrolls to the top and focuses `<main>`.
3. **Fill in Name, Email and Message.** The topic select (now including "AI Operations") is optional.
4. **Press Send message.** The mailto link opens with the topic in the subject and body, the form clears, and the green success banner shows.

**Secondary paths**
- **From Home to the new section:** Home pillar **Learn more** (AI Operations) → `/services#ai-operations`, scrolled to the section → **Book a consultation**.
- **Have us run it for you:** this link on the Home Posterra panel or the Products page → `/services#ai-operations`.
- **Footer:** **AI Operations** → `/services#ai-operations`.
- **Within the AI Operations section:** the item link **See Posterra** → `/products`.
- **Insights article:** inline links **Posterra**, **AI Operations** and **book a consultation**.
- **Existing paths are unchanged:** Insights, Products, Systems and Engagements.

The header (eight links, or the Menu button below 1280px), the CTA and the footer are on every page, so no page is a dead end.

## Screens and states
**Static site.** There is no loading spinner: React hydrates the prerendered HTML. Long words wrap with `overflow-wrap:anywhere`, and images reserve their space through their width and height attributes.

**Pages (unchanged)**
- `/`, `/services`, `/products`, `/systems`, `/training`, `/engagements`, `/about`, `/contact`.
- `/insights` and its three articles.
- `404.html`.
- `sitemap.xml` (12 URLs) and `robots.txt`.

**Services page (`/services`)**
1. **Page band:** the lead is exactly "Four ways we help, from first strategy and custom systems to running all the AI you already use."
2. **Sections, in order:** AI Enablement, Training, Custom Development, **AI Operations**.
3. **The AI Operations section** has the same markup as the others:
   - eyebrow "Run and govern";
   - h2 "AI Operations";
   - the intro;
   - typical engagement "2 to 4 weeks to set up, then optional monthly management";
   - the item list with line icons eye, chart, shield, gauge, doc and refresh;
   - the last item ends with the text link **See Posterra** (to `/products`).
4. **Screenshot:** in the photo position and column, an `<img class="service-screenshot">` with:
   - `src="/images/posterra-ai-ledger-2026-12.png"`, `width="1300" height="813"`, `loading="lazy"`;
   - alt "An AI spend report with every AI cost charged to a team".
5. **Anchor:** `/services#ai-operations` scrolls the section heading below the sticky header (existing `scroll-margin-top`).

**Home page (`/`)**
- **Hero value prop:** the new text. The title, the buttons and the Posterra hero link are unchanged.
- **Pillars:**
  - h2 "Four ways we help";
  - four cards; the fourth is AI Operations, with the screenshot strip, the gauge icon tile and **Learn more**.
- **Posterra panel:**
  - the screenshot is `posterra-ai-ledger-2026-12.png` (1300 × 813, same alt);
  - the buttons are unchanged;
  - after **More about Posterra** comes **Have us run it for you**.

**Products page**
- The intro screenshot and the two gallery figures use the 2026-12 files, with the same alts and captions.
- **Have us run it for you** sits below the button row.

**Home Posterra panel (the "What we build" section)**
- The "What we build" section holds the Posterra panel: tag, name, subtitle, description, four highlights, the Built on line in the mono font, the two buttons and the text links, with the screenshot beside the text at 1024px and up.
- The About page keeps its "Leadership" eyebrow above Founder.

**Edge states**
- Long item names wrap.
- The pillar card copy differs in length; cards in a row stay equal height, and **Learn more** is pinned to the bottom with `margin-top:auto`.
- A screenshot that fails to load keeps its 1300:813 box and border, and its alt text shows.
- Unknown slugs show the existing Not found page.

**Contact form states (unchanged)**
- Error messages: "Please enter your name.", "Please enter a valid email address.", "Please enter a message."
- Focus moves to the first invalid field.
- The submit button is never disabled.

## Layout
**Global (as now)**
- Container max-width 1200px.
- Side padding 24px on phones, 40px from 1024px.
- Section padding 64px on phones, 96px from 1024px.
- `html, body { overflow-x:hidden }`, and grid children get `min-width:0`.
- Breakpoints: below 768 is phone, 768–1023 is tablet, 1024 and up is desktop, and the desktop nav starts at 1280.
- **Header:** unchanged. It is one row with `flex-wrap:nowrap`, and nothing wraps or clips from 1200px to 1440px.

**Pillar grid (changed)**
- `display:grid; gap:24px; align-items:stretch`.
- One column below 768px.
- `repeat(2, minmax(0,1fr))` from 768px, and the same 2 × 2 grid at 1024px and up, with a 32px gap. The three-column rule is removed.
- Cards use `display:flex; flex-direction:column`, so every card in a row is the same width and height.
- At 1280px the grid is two cards per row, each about 568px wide. It is not a stretched phone column.

**Pillar strip**
- The strip keeps its existing height and crop (`object-fit:cover`).
- `.pillar-strip-screenshot { object-position:left top; }`.

**Services AI Operations section**
- The same two-column grid as the other sections: text in one column, the screenshot in the photo column. It stacks on phones with the screenshot in the photo's position.
- `.service-screenshot { display:block; width:100%; height:auto; border:1px solid var(--color-hairline); border-radius:var(--radius-md); }`.

**Text links "Have us run it for you"**
- **Home Posterra panel:** placed inline after **More about Posterra**. The two links sit in a flex-wrap row with a 24px gap and wrap onto two lines at 390px.
- **Products page:** 24px below the button row.

Nothing scrolls sideways at 390px.

## Design tokens
**Approach:** plain CSS. Tokens live in `src/styles/theme.css` (mirrored in `src/theme/tokens.ts`), and component classes live in `global.css`.
- System fonts only. No dark theme. No new tokens.
- No `style=` attributes and no inline scripts, except the build-written JSON-LD data block.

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
```

**Type scale at 1024px and up**
- Hero 64/70, h1 48/56, h2 42/50, h3 22/30 (serif 600).
- Lead 21, body 18 (line-height 1.6), small 15.

**Theme color:** `#0B1F3A`.

The screenshot border (`#E3E8EF`) is decorative, not a UI part. The image carries its own alt text.

**Contrast pairs**

| foreground hex | background hex | use | size (normal, large or ui) |
|---|---|---|---|
| #0B1F3A | #FFFFFF | headings, nav links, card titles, pillar titles incl. AI Operations | normal |
| #0B1F3A | #F2F7F7 | headings on pale, AI Operations h2 and item names on pale | normal |
| #2B3645 | #FFFFFF | body, input text, pillar descriptions, service items, topic select text | normal |
| #2B3645 | #F2F7F7 | body on pale, service intro and items on pale | normal |
| #556275 | #FFFFFF | muted text, placeholder, Required tag, typical engagement, dates, byline | normal |
| #556275 | #F2F7F7 | muted on pale, typical engagement on pale | normal |
| #556275 | #E6EBF1 | disabled button text | normal |
| #17696A | #FFFFFF | links, eyebrows ("Run and govern"), Learn more, Have us run it for you, See Posterra, secondary button label | normal |
| #115455 | #FFFFFF | link hover | normal |
| #17696A | #F2F7F7 | links and eyebrows on pale, Have us run it for you on pale | normal |
| #115455 | #F2F7F7 | link hover on pale | normal |
| #17696A | #FFFFFF | check icons, arrow icons, focus ring, focused input border, nav current underline | ui |
| #17696A | #E6F2F2 | icon tiles incl. gauge, eye, chart, shield, doc, refresh; Open source tag; secondary hover | normal |
| #FFFFFF | #17696A | primary button label, step numerals | normal |
| #FFFFFF | #115455 | primary button label hover | normal |
| #1F8A8A | #FFFFFF | diagram arrows, step line | ui |
| #1F8A8A | #F2F7F7 | diagram arrows on pale | ui |
| #1F8A8A | #0B1F3A | diagram arrows on navy | ui |
| #7A8699 | #FFFFFF | form control and filter borders, topic select border | ui |
| #17696A | #F2F7F7 | focus ring on pale | ui |
| #FFFFFF | #0B1F3A | page-band h1, navy body, selected filter | normal |
| #FFFFFF | #071528 | CTA band, footer text | normal |
| #FFFFFF | #102A4C | dark diagram labels, deliverable cards | normal |
| #FFFFFF | #304158 | hero h1 over photo | large |
| #B8C4D6 | #304158 | hero value prop over photo | normal |
| #5FC4C4 | #304158 | hero eyebrow over photo | normal |
| #B8C4D6 | #0B1F3A | page-band lead (Services lead) | normal |
| #B8C4D6 | #071528 | footer line, location line, copyright | normal |
| #B8C4D6 | #102A4C | capability descriptions | normal |
| #5FC4C4 | #0B1F3A | page-band eyebrow, links on navy | normal |
| #5FC4C4 | #071528 | footer headings, footer links incl. AI Operations | normal |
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
- Touch targets are at least 44 × 44px.
- Focus-visible uses `--focus-ring` with a 2px offset (`#5FC4C4` on navy).
- Transitions are 200ms ease-out.

**Unchanged:** buttons, header, page band, form, footer, CtaBand, ArticleCard and the Products components.

**Pillar card (`.card .pillar-card`), four instances**
- **Contents:** the strip image, the icon tile, an h3 title, the description, and **Learn more** with `<span class="visually-hidden"> about {title}</span>` and an arrow icon.
- **States:**
  - hover: `--shadow-card-hover`, link color `#115455`;
  - focus-visible: ring on the link;
  - active: `#115455`.
- No disabled or loading state.
- **The AI Operations card:**
  - strip `img.pillar-strip-screenshot` with `width="1300" height="813"`;
  - the gauge icon (24 × 24 stroke, `aria-hidden`) in a 48px `#E6F2F2` tile with `--radius-md`.

**Service section (shared)**
- Contents: eyebrow, h2, intro, typical engagement, and an item list with an icon tile per item.
- An optional item `link` renders as a `<Link>` text link.

**Service screenshot (`.service-screenshot`)**
- A static image with a 1px hairline border and a 12px radius.
- No interactive states.

**Text link (`.text-link`), used for Have us run it for you, See Posterra, More about Posterra and All insights**
- `#17696A`, underlined, inline-flex, min-height 44px.
- A trailing 16px arrow icon (`aria-hidden`).
- Hover `#115455`; focus-visible ring; active `#115455`.

**Icons:** line icons named eye, chart, shield, gauge, doc and refresh exist in `Icons.tsx`. Each uses a 24 × 24 viewBox, stroke `currentColor` at 1.75, and `aria-hidden="true"`.

## Accessibility
**Landmarks:** a skip link, `<header>`, `<nav aria-label="Main">`, `<main id="main" tabIndex=-1>` and `<footer>`.

**Headings:** one h1 per page, with nothing skipped.
- `/services`: the h1, then four section h2s (the last is "AI Operations"), then the CTA band h2.
- Home: the h2 "Four ways we help", with four h3 pillar titles.

**Accessible names**
- "Learn more about AI Enablement", "Learn more about Training", "Learn more about Custom Development", "Learn more about AI Operations".
- The two **Have us run it for you** links share a name and a destination, which is allowed.

**Alt text**
- AI Operations screenshot and pillar strip: "An AI spend report with every AI cost charged to a team".
- Products and Home Posterra images: their alts are unchanged.

**Icons:** all `aria-hidden`. Every meaning is carried by text.

**Keyboard:** tab order follows visual order. The `#ai-operations` anchor moves focus and scroll to the section.

**Motion:** `prefers-reduced-motion` removes transitions and smooth scrolling.

**Color:** body links are underlined, and the current nav item has an underline. Nothing relies on color alone.

**Banned words:** "example", "examples" and "illustrative" must not appear in UI copy, alt text, titles or descriptions. The article bodies are exempt.

## Content and microcopy
**Home**
- **Hero value prop:** "We build custom AI systems for small and medium-sized businesses, and we help you see, control and cut the cost of all the AI you already use. A senior data scientist leads every engagement."
- **Pillars heading:** "Four ways we help".
- **Fourth pillar:**
  - title "AI Operations";
  - description "We help you see, control and cut what you spend on AI: one inventory of every tool and agent, one monthly bill charged to teams, and policies that keep customer data out of prompts. Set up once, or run by us every month.";
  - link **Learn more**.

**Text links**
- **Have us run it for you** → `/services#ai-operations`, on the Home Posterra panel and the Products page.
- **See Posterra** → `/products`.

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

**Footer**
- Services links: AI Enablement, Training, Custom Development, AI Operations.
- Footer line: "AI enablement, training, custom development and AI operations."

**Insights:** the last paragraph of "where-does-your-ai-money-go" is exactly the text given in the task, with the links [Posterra](/products), [AI Operations](/services#ai-operations) and [book a consultation](/contact). All other article text is unchanged.

**Search metadata:** titles are unchanged. Descriptions apply to the meta description, og:description and twitter:description.

| Page | Title | Description |
|---|---|---|
| `/` | "Milwaukee AI Consulting & Custom AI Development \| The Bayes Group" | "AI consulting, custom development and AI operations in Milwaukee and across the US: we build AI systems and help you track, govern and cut AI spend." |
| `/services` | "AI Consulting Services \| The Bayes Group" | "AI enablement, team training, custom AI development and AI operations that deliver measurable results for your business." |
| all others | unchanged | unchanged |

The JSON-LD Organization/ProfessionalService description uses the `/` description. `knowsAbout` ends with "AI operations" and "AI cost management".

**Everything else is unchanged.** This includes the menu order, the location line, the Insights copy, the og:image and the head tags, and the contact email info@thebayesgroup.com.
