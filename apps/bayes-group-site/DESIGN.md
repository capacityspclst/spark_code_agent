# DESIGN.md: The Bayes Group marketing site (prerendered static)

> **Scope of the current change:** the Home engagement section presents real work the firm builds and leads with Posterra.
> - Section 7 is renamed: eyebrow "WHAT WE BUILD", h2 "Systems we design, build and run", region label "What we build".
> - The three engagement cards lose their former tag and note, including the content fields. Industry, name, challenge, system and sustained texts stay exactly as they are, in the same order.
> - A wide Posterra feature panel sits between the h2 and the three cards.
> - The About eyebrow above "Founder" becomes "Leadership".
> - The words "example", "examples" and "illustrative" (any case) appear nowhere in visible text, accessible names, alt text, page titles or meta descriptions. Code identifiers and CSS class names may keep them.
>
> Layout, tokens, photos and all other copy stay as they are.

## Users and goal
**Users:** owners, operations leaders and technical managers at small and medium-sized businesses (first), plus enterprise leaders buying a premium program. They arrive from referrals, search or shared links, often on a phone, and they distrust AI hype.

**The one job:** see within a minute that a credentialed, senior data scientist builds specific, observable, sustainable AI systems at the right size for them, then book a consultation.

**Success feels like:**
- "He has built this before, and here is the code."
- "He leads it personally, and my team will own it."

Posterra on GitHub is verifiable proof of real work. Pages render complete with no flash. The visitor's email app opens with the message ready to send.

## Primary flow
1. Land on Home (`/`). The hero shows the h1, the value proposition, **Book a consultation** and **See how we build**.
2. Press **Book a consultation** (hero, header, Menu panel or any CTA band). This opens `/contact`, scrolls to the top and moves focus to `<main>`.
3. Fill in **Name**, **Email** and **Message**. **Company**, **Company size** and **What can we help with?** are optional.
4. Press **Send message**. On a valid form, two things happen:
   - The browser navigates once to `mailto:info@thebayesgroup.com?subject=…&body=…`.
   - The form clears, and a focused green banner reads: "Your email app should open with your message ready to send. If it didn't, email us at info@thebayesgroup.com."

On an invalid form, nothing opens and the field errors show.

**Secondary paths**
- Home → What we build → **View Posterra on GitHub**. This opens the GitHub repository in a new tab, and the site stays open.
- **See how we build** → `/systems` → **Book a consultation**.
- Who we serve → `/engagements` → a tier button → `/contact`.
- About → founder card → **Book a consultation** in the header or footer.

The header holds all six links and the CTA on every page. The footer reaches every page, so no page is a dead end.

## Screens and states
**Static site**
- There is no data loading or spinner. React hydrates the prerendered HTML.
- Long words, URLs and email addresses wrap with `overflow-wrap:anywhere`.
- Every image reserves its space with width and height.
- If an image fails to load, its alt text shows.

**Pages and metadata**
- Pages and built files are unchanged: `/`, `/services`, `/systems`, `/training`, `/engagements`, `/about`, `/contact` and `404.html`.
- Also built: `sitemap.xml` (7 pages) and `robots.txt`.
- Titles and descriptions are as now. None contains the banned words.

**Navigation states (as now)**
- A route change scrolls to the top and focuses main.
- Hash targets use `scroll-margin-top:96px`.
- The header gets `.is-scrolled` when `scrollY > 0`.

**Home sections (in order, background in brackets)**
1. Hero [photo + navy overlay]
2. Credibility strip [white card]
3. Who we serve [white]
4. Systems band [navy]
5. Pillars [pale]
6. How we work [white]
7. What we build [pale]
8. Why The Bayes Group [white]
9. CTA band [navy-deep]

**Section 7, What we build**
- Markup: `<section aria-label="What we build">`.
- Order inside the section:
  1. Eyebrow "WHAT WE BUILD"
  2. h2 "Systems we design, build and run"
  3. The Posterra panel
  4. The three engagement cards: Agentic document intake, Connected maintenance forecasting, Customer service copilot. Each card has no tag and no note.
- Edge states:
  - Long highlight lines wrap.
  - The "Built on" line wraps between words.
  - A failed screenshot shows its alt text inside the bordered box, which keeps its reserved 1300:1000 ratio.
  - The GitHub URL is never shown as text.

**About**
- Page band, then mission beside the photo.
- Eyebrow "Leadership" above the h2 "Founder", followed by one founder card.
- Four value cards.

**Contact form states (as now)**
- Default: the "Required" tag shows on Name, Email and Message. The email placeholder reads "name@company.com".
- Error (on blur and on submit): focus moves to the first invalid field.
  - "Please enter your name."
  - "Please enter a valid email address."
  - "Please enter a message."
- Success: the banner described in the Primary flow.
- The submit button is never disabled and has no loading state.

**Not found:** h1 "Page not found", **Back to home**, **View services**.

## Layout
**Global**
- Container max-width 1200px, side padding 24px (phone) / 40px (≥1024px).
- `html, body { overflow-x:hidden }`.
- Breakpoints: <768 phone, 768–1023 tablet, ≥1024 desktop.
- Section padding 64px (phone) / 96px (desktop).
- Spacing: eyebrow 12px above the h2, h2 48px above the content.

**Posterra panel (`.posterra-panel`)**
- Surface: white, 1px `#E3E8EF` border, radius 12px, `--shadow-card`.
- Padding: 24px (phone), 32px (tablet), 40px (desktop).
- Spacing: 32px below the panel, before the cards grid.
- Text column, top to bottom:
  - tag;
  - 12px gap, h3;
  - 4px gap, subtitle;
  - 16px gap, description (max 62ch);
  - 16px gap, highlight list (8px between items);
  - 16px gap, Built on line;
  - 24px gap, button.
- Phone and tablet (<1024px): one column. The screenshot sits full width 24px below the button.
- Desktop (≥1024px): `grid-template-columns:minmax(0,5fr) minmax(0,7fr)`, gap 48px, `align-items:center`. Text is on the left, the screenshot on the right.
- Image: `width:100%; height:auto; border:1px solid var(--color-hairline); border-radius:var(--radius-md); display:block`.

**Phone (390px)**
- Single column throughout. Hero buttons are full-width.
- The engagement cards stack, 24px apart.
- The founder card stacks: a 128px photo, then the text.

**Desktop (1280px):** 12-column grid with 32px gutters.
- Who we serve: 7 | 5 columns.
- Pillars and engagement cards: 3 columns.
- Steps: 4 columns.
- Why: photo 5 | points 7 columns.
- Contact: form 7 | aside 5 columns.
- Founder card: grid `160px minmax(0,1fr)`, max-width 880px.

Nothing scrolls sideways at 390px.

## Design tokens
**Approach:** plain CSS. Tokens live in `src/styles/theme.css` (mirrored in `src/theme/tokens.ts`). Component classes live in `global.css`. Fonts are system fonts only. There is no dark theme. No new tokens are added.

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
- Panel subtitle: 17px sans, muted.
- Built on line: 14px mono, muted.

**Contrast pairs**

| foreground hex | background hex | use | size (normal, large or ui) |
|---|---|---|---|
| #0B1F3A | #FFFFFF | headings, nav links, labels, card titles, Posterra h3 | normal |
| #0B1F3A | #F2F7F7 | headings on pale, What we build h2 | normal |
| #2B3645 | #FFFFFF | body, input text, Posterra description and highlights | normal |
| #2B3645 | #F2F7F7 | body on pale | normal |
| #556275 | #FFFFFF | muted text, placeholder, Required tag, Posterra subtitle, Built on line | normal |
| #556275 | #F2F7F7 | muted text on pale | normal |
| #556275 | #E6EBF1 | disabled button text | normal |
| #17696A | #FFFFFF | links, eyebrows, secondary button label and border, View Posterra on GitHub | normal |
| #17696A | #F2F7F7 | links, eyebrows on pale, WHAT WE BUILD eyebrow | normal |
| #17696A | #FFFFFF | check icons, highlight check icons, focus ring, focused input border | ui |
| #17696A | #E6F2F2 | icons in tiles, audience chip, Open source tag, secondary button hover | normal |
| #FFFFFF | #17696A | primary button label, step numerals | normal |
| #FFFFFF | #115455 | primary button label hover | normal |
| #1F8A8A | #FFFFFF | diagram arrows, step line | ui |
| #1F8A8A | #F2F7F7 | diagram arrows on pale | ui |
| #1F8A8A | #0B1F3A | diagram arrows on navy | ui |
| #7A8699 | #FFFFFF | form control and filter borders | ui |
| #17696A | #F2F7F7 | focus ring on pale | ui |
| #FFFFFF | #0B1F3A | navy headings, body, selected filter | normal |
| #FFFFFF | #071528 | CTA band, footer text | normal |
| #FFFFFF | #102A4C | dark diagram labels, deliverable cards | normal |
| #FFFFFF | #304158 | hero h1 over photo | large |
| #B8C4D6 | #304158 | hero value prop over photo | normal |
| #5FC4C4 | #304158 | hero eyebrow over photo | normal |
| #B8C4D6 | #0B1F3A | page-band lead | normal |
| #B8C4D6 | #071528 | footer line, copyright | normal |
| #B8C4D6 | #102A4C | capability descriptions | normal |
| #5FC4C4 | #0B1F3A | eyebrows, links on navy | normal |
| #5FC4C4 | #071528 | footer headings, footer email link | normal |
| #5FC4C4 | #102A4C | dark diagram group labels | normal |
| #5FC4C4 | #0B1F3A | focus ring on navy | ui |
| #0B1F3A | #5FC4C4 | Premium label | normal |
| #0B1F3A | #FFFFFF | on-dark primary button label | normal |
| #B42318 | #FFFFFF | field error text and icon | normal |
| #B42318 | #FFFFFF | invalid input border | ui |
| #146C43 | #E8F5EE | success banner text, icon and link | normal |

## Components
**General**
- Touch targets are at least 44×44px.
- Focus-visible: `--focus-ring` with a 2px offset; the ring is `#5FC4C4` on navy.
- Transitions are 200ms ease-out.

**Buttons**
- 48px tall, radius 6px.
- Primary: `#17696A`, hover `#115455`, active `translateY(1px)`.
- Secondary (the site's existing class): white, 1px `#17696A` border, `#17696A` label, hover `#E6F2F2`, focus-visible ring, active `translateY(1px)`.
- No loading or disabled state is used.

**Header, page band, cards, diagram, steps, tier cards, filters, form fields, footer, founder card, success banner, contact logic:** as now.

**Engagement cards:** as now, but with no tag and no note.

**Posterra panel**
- Tag: the existing tag class, `#17696A` on `#E6F2F2`, pill radius, 13px 600, text "Open source".
- `<h3>Posterra</h3>`.
- Subtitle `<p>`.
- Description `<p>`.
- `<ul>` with four `<li>`. Each item has a 20px check icon in `#17696A` (aria-hidden) and an 8px gap to the text.
- `<p class="posterra-panel__built-on">`.
- Link:
  `<a class="<secondary button class>" href="https://github.com/capacityspclst/posterra" target="_blank" rel="noopener noreferrer">View Posterra on GitHub<span class="visually-hidden"> (opens in a new tab)</span></a>`
- Image:
  `<img src="/images/posterra-ai-ledger.png" width="1300" height="1000" loading="lazy" alt="Posterra AI ledger: every AI cost charged to a cost center">`
- The image file is not edited.
- The panel is not interactive, so it has no hover state.

## Accessibility
- **Landmarks:** skip link, `<header>`, `<nav aria-label="Main">`, `<main id="main" tabIndex=-1>`, `<footer>`.
- **Headings:** one h1 per page, in order.
  - Home section 7: h2 "Systems we design, build and run", then h3 "Posterra", then the three card h3s.
  - About: h1, then h2 "Founder", then h3 "John Platais".
- **Region:** section 7 is a region named "What we build".
- **GitHub link:** its accessible name is "View Posterra on GitHub (opens in a new tab)".
- **Images:** the screenshot and the photos have descriptive alt text. Icons are `aria-hidden`.
- **Form:** labels with `for`, `aria-describedby` errors and `noValidate` (as now).
- **Keyboard:** tab order follows the visual order. In the panel, the GitHub link sits before the card content.
- **Not color alone:** errors have an icon and text; links on navy are underlined.
- **Motion:** `prefers-reduced-motion` removes transitions and transforms.
- **Banned words:** "example", "examples" and "illustrative" (any case) must not appear in visible text, aria-labels, alt text, titles or meta descriptions.
- **Language:** `<html lang="en">`.

## Content and microcopy
**What we build (Home, section 7)**
- Eyebrow: "WHAT WE BUILD". h2: "Systems we design, build and run".
- Tag: "Open source". Name: "Posterra".
- Subtitle: "The control plane for all AI use".
- Text: "Build AI agents without code, and see, price and govern every AI call an organization makes. Posterra combines a locked-down agent builder, one AI gateway for local and cloud models, and a control plane for policy, cost, inventory and compliance, on open source in a single Helm chart that runs on a laptop, an NVIDIA DGX Spark or Azure Kubernetes Service."
- Highlights, in order:
  1. "Policies block or redact sensitive data before a model sees the prompt"
  2. "One ledger of every AI cost, charged back to cost centers"
  3. "Shadow-tests cheaper or local models on real calls before switching"
  4. "Evidence packs for the EU AI Act, ISO/IEC 42001 and NIST AI RMF"
- Built on: "Built on Langflow, LiteLLM, Open Policy Agent, Keycloak, OpenTelemetry and Kubernetes".
- Link: **View Posterra on GitHub**.
- Alt: "Posterra AI ledger: every AI cost charged to a cost center".
- The three cards keep their texts unchanged and have no tag and no note.

**About:** eyebrow "Leadership" above h2 "Founder". The founder copy is as now.

**Contact:** email placeholder "name@company.com". All other copy is as now, including **Send message** and the success and error texts.

**Everything else** (hero, credibility, Who we serve, pillars, Why, engagements, footer, docs) is unchanged.
