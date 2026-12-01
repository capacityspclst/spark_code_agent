# DESIGN.md: The Bayes Group marketing site (prerendered static)

> **Scope of the current change:** launch readiness for a firm with one founder, John Platais.
> - About shows one real founder card (photo, credentials, bio).
> - Copy that claims several founders or a staff team is replaced.
> - The Home testimonial section is removed.
> - The contact email is info@thebayesgroup.com everywhere.
> - The contact form opens the visitor's email app with a prefilled mailto link.
>
> No visible "placeholder" text remains anywhere. Layout, tokens, photos and all other copy stay as they are.

## Users and goal
**Users:** owners, operations leaders and technical managers at small and medium-sized businesses (first), plus enterprise leaders buying a premium program. They arrive from referrals, search or shared links, often on a phone, and they distrust AI hype.

**The one job:** see within a minute that a credentialed, senior data scientist builds specific, observable, sustainable AI systems at the right size for them, then book a consultation.

**Success feels like:** "The founder has built this before, he leads it personally, and my team will own it." Shared links show real titles and descriptions. Pages render complete with no flash. The visitor's email app opens with the message ready to send.

## Primary flow
1. Land on Home (`/`). The hero shows the h1, the value proposition, **Book a consultation** and **See how we build**.
2. Press **Book a consultation** (hero, header, Menu panel or any CTA band). This opens `/contact`, scrolls to the top and moves focus to `<main>`.
3. Fill in **Name**, **Email** and **Message**. **Company**, **Company size** and **What can we help with?** are optional.
4. Press **Send message**. On a valid form, two things happen:
   - The browser navigates once to `mailto:info@thebayesgroup.com?subject=…&body=…`.
   - The form clears, and the focused green banner reads: "Your email app should open with your message ready to send. If it didn't, email us at info@thebayesgroup.com." The address in the banner is a mailto link.

On an invalid form nothing opens and the field errors show.

**Secondary paths**
- **See how we build** → `/systems` → **Book a consultation**.
- Who we serve → **See engagements** / **Enterprise engagements** → `/engagements` → a tier button → `/contact`.
- About → the founder card → **Book a consultation** in the footer or header.

The header holds all six links and the CTA on every page. The footer also reaches every page, so no page is a dead end.

## Screens and states
**Static site behaviour**
- There is no data loading, network call or spinner. React hydrates the prerendered HTML.
- Long words and email addresses use `overflow-wrap:anywhere`.
- Every image reserves its space with width and height.
- If an image fails to load, its alt text shows on `#0B1F3A`.

**Pages and built files** (unchanged)
- Pages: `/` (index.html), `/services`, `/systems`, `/training`, `/engagements`, `/about` and `/contact`, each as `dist/<path>/index.html`.
- Unknown addresses: `dist/404.html` ("Page not found").
- Also built: `sitemap.xml` (7 pages), `robots.txt`, `favicon.svg` and `dist/images/`.

**Page metadata.** The meta description and og:description use the same string. Titles are unchanged.

| Path | Description |
|---|---|
| / | Evidence-driven AI consulting, training and custom development, led by a credentialed data scientist. |
| /training | Practical AI courses for executives, managers and technical teams, taught by a working data scientist. |
| /about | Meet the founder of The Bayes Group and the values that guide our work. |
| /systems | Agentic and multi-system AI, designed to be observable from day one and built to be sustained by your team. |
| /engagements | Right-sized AI engagements for small and medium-sized businesses, and a premium enterprise tier. |
| /services, /contact, 404 | (as now) |

**Navigation states (as now)**
- First load: no scroll and no focus change.
- Route change: scroll to the top and focus `<main id="main" tabIndex=-1>`.
- Hash targets: `scroll-margin-top: 96px`.
- Header: `.is-scrolled` (when `scrollY > 0`) adds a white background and a 1px `#E3E8EF` bottom border.

**Home sections (in order, background in brackets)**
1. Hero [photo + navy overlay]
2. Credibility strip [white card overlapping the hero by 48px]
3. Who we serve [white]
4. Systems band [navy]
5. Pillars [pale]
6. How we work [white]
7. Example engagements [pale]
8. Why The Bayes Group [white]
9. CTA band [navy-deep]

There is no testimonial section and no testimonial content constant. Example engagements is followed directly by Why The Bayes Group, with the normal section spacing. The last link in main is **Book a consultation**.

**About**
- Page band, then mission beside the photo.
- Section h2 "Founder" with one founder card.
- Four value cards.

There are no Placeholder tags, avatar placeholders or placeholder notes. Edge cases: credential lines wrap; the bio wraps at a 68ch max line length; a failed photo shows the alt text "John Platais" inside the circle.

**Systems, Engagements, Services and Training:** as now.
- Engagements tier item: "Senior, founder-led delivery".
- Training: "Showing 6 courses"; filtered: "Showing 2 courses for Managers".
- Training empty state: "No courses for this audience yet." with **Show all courses**.

**Contact**
- Navy band: eyebrow "CONTACT", h1 "Book a consultation", lead, and the "Prefer email? info@thebayesgroup.com" line.
- Below the band: the form section with the "What happens next" card.

**Contact form states**
- **Default:** empty fields, with the "Required" tag on Name, Email and Message.
- **Error** (on blur and on submit): focus moves to the first invalid field.
  - "Please enter your name."
  - "Please enter a valid email address."
  - "Please enter a message."
- **Success:** the mailto opens once, the form clears and the focused `role="status"` banner shows the success text with a mailto link.
- **No email app:** the banner text tells the visitor to email the address directly.
- **Loading:** none. The button is never disabled.

**Not found:** h1 "Page not found", "The page you're looking for doesn't exist or has moved.", **Back to home** and **View services**.

## Layout
**Global**
- Container max-width 1200px, side padding 24px (phone) / 40px (≥1024px).
- `html, body { overflow-x:hidden }`. Images and SVGs use `max-width:100%; height:auto`.
- Breakpoints: <768 phone, 768–1023 tablet, ≥1024 desktop.
- Section padding 64px (phone) / 96px (desktop).
- Eyebrow 12px above the h2, h2 16px above the intro, 48px from the intro to the content.

**Phone (390px)**
- Single column throughout. Hero buttons are full-width and stacked with a 12px gap.
- Credibility strip is a 2×2 grid. Panels and steps stack.
- Contact: band, then form, then aside.
- Founder card is one column:
  - a 128×128 circular photo, top-left;
  - 24px gap;
  - name, role, credentials list (16px top margin), bio paragraphs (16px apart).

**Desktop (1280px):** 12-column grid with 32px gutters. All sections as now.
- Who we serve: 7 | 5 columns.
- Pillars and examples: 3 columns.
- Steps: 4 columns.
- Why: photo 5 | points 7 columns.
- Contact: form 7 | aside 5 columns.
- Footer: `2fr 1fr 1fr`.
- Founder card (≥768px):
  - max-width 880px, left-aligned in the container;
  - grid `160px minmax(0,1fr)`, gap 40px, `align-items:start`;
  - photo 160×160 on the left; name, role, credentials and bio on the right (bio max 68ch).

Nothing scrolls sideways at 390px.

## Design tokens
**Approach:** plain CSS. Tokens live in `src/styles/theme.css` (mirrored in `src/theme/tokens.ts`). Component classes live in `global.css`. Fonts are system fonts only. There is no dark theme.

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
.founder-card__photo { width:128px; height:128px; border-radius:50%; object-fit:cover; }
@media (min-width:768px) { .founder-card__photo { width:160px; height:160px; } }
```

**Type scale at ≥1024px**
- hero 64/70, h1 48/56, h2 42/50, h3 22/30 (serif 600).
- lead 21, body 18 (line-height 1.6).

The existing placeholder tokens and classes may remain in CSS but are unused.

**Contrast pairs**

| foreground hex | background hex | use | size (normal, large or ui) |
|---|---|---|---|
| #0B1F3A | #FFFFFF | headings, nav links, labels, founder name, card titles | normal |
| #0B1F3A | #F2F7F7 | headings on pale | normal |
| #2B3645 | #FFFFFF | body, input text, founder bio and credentials | normal |
| #2B3645 | #F2F7F7 | body on pale | normal |
| #556275 | #FFFFFF | muted text, input placeholder, Required tag | normal |
| #556275 | #F2F7F7 | muted text on pale | normal |
| #556275 | #E6EBF1 | disabled button text | normal |
| #17696A | #FFFFFF | links, eyebrows, founder role line, Learn more | normal |
| #17696A | #F2F7F7 | links, eyebrows on pale | normal |
| #17696A | #FFFFFF | credential check icons, focus ring, focused input border | ui |
| #17696A | #E6F2F2 | icons in tiles, audience chip, Illustrative example tag | normal |
| #FFFFFF | #17696A | primary button label, step numerals | normal |
| #FFFFFF | #115455 | primary button label hover | normal |
| #1F8A8A | #FFFFFF | diagram arrows, step line | ui |
| #1F8A8A | #F2F7F7 | diagram arrows on pale | ui |
| #1F8A8A | #0B1F3A | diagram arrows on navy | ui |
| #7A8699 | #FFFFFF | form control and filter borders | ui |
| #17696A | #F2F7F7 | focus ring on pale | ui |
| #FFFFFF | #0B1F3A | headings, page-band h1, body, selected filter | normal |
| #FFFFFF | #071528 | CTA band, footer text and links, Enterprise card | normal |
| #FFFFFF | #102A4C | dark diagram labels, deliverable cards | normal |
| #FFFFFF | #304158 | hero h1 over photo | large |
| #B8C4D6 | #304158 | hero value prop over photo | normal |
| #5FC4C4 | #304158 | hero eyebrow over photo | normal |
| #B8C4D6 | #0B1F3A | page-band lead, "Prefer email?" text | normal |
| #B8C4D6 | #071528 | footer line, copyright | normal |
| #B8C4D6 | #102A4C | capability and deliverable descriptions | normal |
| #5FC4C4 | #0B1F3A | eyebrows, mailto link, links on navy | normal |
| #5FC4C4 | #071528 | footer headings, footer email link | normal |
| #5FC4C4 | #102A4C | dark diagram group labels | normal |
| #5FC4C4 | #0B1F3A | focus ring on navy | ui |
| #0B1F3A | #5FC4C4 | Premium label | normal |
| #0B1F3A | #FFFFFF | on-dark primary button label | normal |
| #B42318 | #FFFFFF | field error text and icon | normal |
| #B42318 | #FFFFFF | invalid input border | ui |
| #146C43 | #E8F5EE | success banner text, icon and its mailto link | normal |

## Components
**General**
- Every touch target is at least 44×44px.
- Focus-visible: `--focus-ring` with a 2px offset; the ring is `#5FC4C4` on navy.
- Transitions are 200ms ease-out. Sections fade in once on entering the view and are visible without JS.

**Header, page band, systems hero, buttons, icons, cards, photos, diagram, steps, example cards, tier cards, filters, form fields, footer:** as now.
- Buttons are 48px tall with radius 6px.
- Primary button: `#17696A`, hover `#115455`, active translateY(1px).
- There is no loading state and submit is never disabled.
- Contact band email link: `<a href="mailto:info@thebayesgroup.com">` in `#5FC4C4`, underlined.
- Footer brand group email: `info@thebayesgroup.com` (mailto).

**Founder card (`.founder-card`)**
- Container: white, 1px `#E3E8EF` border, radius 12px, padding 24px (32px desktop), `--shadow-card`.
- `<img class="founder-card__photo">` attributes:
  - `src="/images/founder-john-platais.jpg"`
  - `srcSet="/images/founder-john-platais-320.jpg 320w, /images/founder-john-platais.jpg 600w"`
  - `sizes="(min-width: 768px) 160px, 128px"`
  - `width="160" height="160"`
  - `alt="John Platais"`, `loading="lazy"`, `decoding="async"`
- h3 "John Platais" (serif 600, navy).
- Role line "Founder & Principal": 15px sans 600, `#17696A`, 4px below the name.
- Credentials `<ul>` with 5 `<li>`. Each item has a 20px check icon in `#17696A` (aria-hidden), 8px between items.
- Bio: two `<p>` elements, body size, `#2B3645`.
- Not interactive, so it has no hover state.

**Success banner:** `#E8F5EE` background, 1px `#146C43` border, radius 12px, padding 16px, with a check icon. It uses `role="status"` and `tabIndex=-1` and is focused on success. The address in its text is an underlined link to `mailto:info@thebayesgroup.com`.

**Contact logic**
- `buildContactMailto(values)` in `src/lib/contactForm.ts` is pure and returns:
  - `mailto:info@thebayesgroup.com?subject=<enc>&body=<enc>`
- Subject: "Consultation request: <topic>", or "Consultation request" when no topic is chosen.
- Body: six lines joined by `\n`: Name, Email, Company, Company size, Topic, Message. Values are trimmed and the whole string uses `encodeURIComponent`.
- `openMailto(href)` in `src/lib/openMailto.ts` sets `window.location.href`. It is called once per valid submit and never on an invalid one.

## Accessibility
- **Landmarks:** skip link "Skip to main content", then `<header>`, `<nav aria-label="Main">`, `<main id="main" tabIndex=-1>`, `<footer>` and `<nav aria-label="Footer">`.
- **Headings:** one h1 per page, in order h1→h2→h3. On About the order is h1 (band), h2 "Founder", h3 "John Platais".
- **Form:**
  - Every control has a `<label for>`.
  - Required fields carry `required`, `aria-required` and the visible "Required" text.
  - Errors are `<p id="{field}-error">` linked by `aria-describedby`.
  - The form uses `noValidate`.
- **Images:**
  - The founder photo alt is "John Platais".
  - Every other photo has descriptive alt text and is never presented as the firm's team or clients.
  - Motifs and icons are `aria-hidden`. Diagrams use title and desc.
- **Keyboard:** tab order follows the visual order. Escape closes the Menu and returns focus to the toggle. After a route change, focus moves to main.
- **Status:** the filter count and the success banner use `role="status"`.
- **Not color alone:**
  - Errors have an icon and text.
  - The selected filter has a check icon.
  - Links on navy and the current nav link are underlined.
  - The Premium label is text.
- **Motion:** `prefers-reduced-motion: reduce` removes transitions, transforms and smooth scroll.
- **Hydration:** the server and client render the same markup. Window is read only in effects and in `openMailto`.
- **Language:** `<html lang="en">`.

## Content and microcopy
**Hero**
- h1: "Evidence-driven AI, built for your business."
- Value proposition: "We design, build and run AI systems for small and medium-sized businesses, from single agents to multi-system architectures, with enterprise-grade rigor and a senior data scientist leading every engagement."
- Buttons: **Book a consultation**, **See how we build**.

**Credibility points:** "Founder-led, credentialed", "Vendor-neutral advice", "Built for small and medium-sized businesses", "Enterprise-grade governance".

**Who we serve**
- SMB panel: as now.
- Enterprise panel: "Founder-led delivery for multi-system and agentic programs across your organization. Governance, security reviews and responsible-AI policy come built in." → **Enterprise engagements**.

**Pillars:** the Custom Development card keeps its first sentence and then reads "We ensure seamless integration and knowledge transfer."

**Why The Bayes Group, first point**
- Title: "Founder-led and credentialed".
- Text: "Every engagement is led by our founder, who holds an MS in Data Science and is a listed inventor on 35 US patents."
- The other points are as now.

**Engagements:** "Senior, founder-led delivery". Everything else as now.

**About founder** (h2 "Founder")
- Name: "John Platais". Role: "Founder & Principal".
- Credentials, in order:
  1. "MS in Data Science, University of Wisconsin-Oshkosh"
  2. "Certified Agentic AI System Architect (ADaSci)"
  3. "Listed inventor on 35 US patents"
  4. "Microsoft Certified Solutions Expert: Data Management and Analytics"
  5. "Lean Six Sigma Green Belt"
- Bio, paragraph 1: "John is an enterprise AI and data platform leader. He spent twelve years in financial technology leading machine-learning work and building a data science team, and today leads enterprise AI and data platforms in manufacturing. He is a listed inventor on 35 US patents."
- Bio, paragraph 2: "His master's research applied gradient boosting and graph neural networks to enterprise configuration management databases. He founded The Bayes Group to bring the same rigor to businesses of every size, and he leads every engagement personally."
- No employer is named anywhere on the site.

**Contact**
- Band: eyebrow "Contact", h1 "Book a consultation".
- Lead: "Tell us what you're working on and we'll reply within one business day."
- "Prefer email? info@thebayesgroup.com".
- Button **Send message**.
- Success: "Your email app should open with your message ready to send. If it didn't, email us at info@thebayesgroup.com."
- Errors as listed in Screens and states. All other copy as now.

**Footer**
- Brand: wordmark, "AI enablement, training and custom development.", info@thebayesgroup.com.
- "Services" and "Company" links as now.
- "© 2026 The Bayes Group".

**Docs**
- DEPLOYMENT.md gains a "## Contact form" section: there is no backend, and a valid submit opens a prefilled mailto to info@thebayesgroup.com.
- SECURITY.md notes that nothing is sent to a server and that values are URL-encoded.
