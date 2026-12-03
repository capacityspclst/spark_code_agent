# DESIGN.md: The Bayes Group marketing site (prerendered static)

> **Scope of the current change: SEO, link sharing and an Insights section.**
> - New page titles and descriptions (below). Page h1s do not change.
> - A location line, "Based in Milwaukee, Wisconsin. Working with clients across the US.", appears in two places:
>   - the footer, under the tagline;
>   - the Contact page, under the contact details.
> - New head tags on every prerendered page: og:image, Twitter card, og:type, icons and theme-color.
> - One JSON-LD `@graph` per page. 404 gets `noindex` and no canonical. `sitemap.xml` is generated at build. Images and icons get cache headers.
> - Home **Learn more** links get visually hidden card names.
> - New **Insights** section:
>   - `/insights` and three article pages at `/insights/<slug>`;
>   - an **Insights** menu item after Engagements;
>   - a Home "Latest insights" section.
> - The desktop nav breakpoint moves from 1200px to **1280px**.
> - Posterra live demo link: a primary button **Try the live demo** (`btn btn-primary`, `POSTERRA_DEMO_URL` = https://demo.thebayesgroup.com/ in `src/content/products.ts`) sits directly before **View Posterra on GitHub** on the Home Posterra panel and on the Products page. It opens in a new tab (`target="_blank" rel="noopener noreferrer"`, with the visually hidden text " (opens in a new tab)") and wraps cleanly on a 390px phone.
> - The firm voice is "we". The founder's employers are never named. The firm is based in Milwaukee, Wisconsin.
>
> Layout, tokens, photos and all other copy stay as they are.

## Users and goal
**Users:** owners, operations leaders and technical managers at small and medium-sized businesses (first), plus enterprise leaders. They arrive from search, referrals or shared links (now with a rich preview card), often on a phone, and they distrust AI hype. Insights readers arrive from search with a concrete problem: ROI, AI spend, or an AI policy.

**The one job:** see within a minute that a credentialed, senior data scientist builds specific, measurable AI at the right size for them, then book a consultation.

**Success feels like:**
- "They have built this before, and here is the code."
- "This article answered my question in plain words, and these people can help me do it."

## Primary flow
1. Land on Home (`/`). The hero shows the h1, the value proposition, **Book a consultation** and **See how we build**.
2. Press **Book a consultation** (hero, header, Menu panel or any CTA band). This opens `/contact`, scrolls to the top and focuses `<main>`.
3. Fill in **Name**, **Email** and **Message**. The other fields are optional.
4. Press **Send message**. The mailto link opens, the form clears, and the green success banner shows (unchanged).

**Secondary paths**
- Header **Insights** → `/insights` → an article title → article → **Book a consultation** (CTA band) → `/contact`.
- Home "Latest insights" → an article card title → article.
- Home "Latest insights" → **All insights** → `/insights`.
- Article → **More insights** link → another article.
- Article breadcrumb **Insights** → `/insights`.
- Inline article links **book a consultation** → `/contact`, and **Posterra** → `/products`.
- Existing paths are unchanged: Products, Systems, Engagements.

The header (all eight links, or the Menu button below 1280px), the CTA and the footer are on every page, so no page is a dead end.

## Screens and states
**Static site**
- There is no loading state or spinner. React hydrates the prerendered HTML.
- Long words wrap with `overflow-wrap:anywhere`. Images reserve their space.

**Pages**
- `/`, `/services`, `/products`, `/systems`, `/training`, `/engagements`, `/about`, `/contact`.
- `/insights` and `/insights/measure-ai-roi-before-you-build`, `/insights/where-does-your-ai-money-go`, `/insights/ai-use-policy-small-business`.
- `404.html`.
- Generated files: `sitemap.xml` (12 URLs) and `robots.txt` (unchanged).

**Navigation**
- The Menu panel lists all eight links plus **Book a consultation**.
- **Insights** has `aria-current="page"` on `/insights` and on every article page.

**Insights page (`/insights`)**
1. Page band [navy], the same markup as About and Contact:
   - eyebrow "INSIGHTS";
   - h1 "Insights";
   - lead "Practical, evidence-driven thinking on putting AI to work."
2. Article list [pale `#F2F7F7`]: one white card per article, in ARTICLES order. Each card has:
   - the date, e.g. "December 2, 2026";
   - an h2 title linking to the article;
   - the description;
   - "N min read".
3. Shared `CtaBand` [navy-deep], identical to the Systems page.

**Article page (`/insights/<slug>`), on a white section**
1. Breadcrumb: "Home / Insights / <title>".
2. h1 title.
3. Byline: "By John Platais · December 2, 2026 · N min read".
4. Body blocks (h2, p, ul), with inline links rendered as `<Link>`. No `[` or `](` ever shows.
5. "More insights" h2 with links to the other two articles.
6. `CtaBand`.

**Home section "Latest insights"**
- Placed directly before Home's closing CTA band ("Ready to put AI to work?").
- Contents: eyebrow "INSIGHTS", h2 "Latest insights", the same three cards (titles as h3), then the text link **All insights**.

**Edge states**
- Long titles wrap on cards, in the breadcrumb and in the h1. The breadcrumb's last item wraps; it is never truncated.
- Many articles: the grid adds rows; card footers stay aligned with `margin-top:auto`.
- Unknown slug: shows the existing Not found page (h1 "Page not found", **Back to home**, **View services**). The document title is the 404 title.

**Location line**
- Footer: a muted `<p>` under the tagline.
- Contact: a muted `<p>` under the contact details.

**Contact form states:** unchanged:
- "Please enter your name."
- "Please enter a valid email address."
- "Please enter a message."

Focus moves to the first invalid field, and the submit button is never disabled.

**Products, Systems and the other pages:** as now.

## Layout
**Global (as now)**
- Container max-width 1200px. Side padding 24px (phone) / 40px (≥1024px).
- `html, body { overflow-x:hidden }`. Grid children get `min-width:0`.
- Section padding 64px (phone) / 96px (desktop).
- Breakpoints: <768 phone, 768–1023 tablet, ≥1024 desktop, **≥1280 desktop nav**.

**Header:** one row, `flex-wrap:nowrap`.
- Below 1280px: logo, **Book a consultation** (≥768px) and **Menu**.
- ≥1280px: logo, eight links and the button.
  - Links use `white-space:nowrap` and keep their font size.
  - The nav gap drops from 24px to 20px (16px if the measurement at 1280px still overflows).
  - The Menu button hides at the same width.
- From 1280px to 1440px nothing wraps, overlaps or is clipped.

**Article card grid**
- `display:grid; gap:24px`.
- One column on phones. `repeat(3, minmax(0,1fr))`, gap 32px, from 1024px. Tablet stays one column.
- Cards stretch to equal height.
- Card padding is 24px (phone) / 32px (≥768px), using `display:flex; flex-direction:column`. The stack inside the card:
  - date;
  - 8px gap, title;
  - 12px gap, description;
  - 24px gap, "N min read", pushed to the bottom with `margin-top:auto`.

**Insights page**
- Page band as About.
- List section padding 64/96px.

**Home "Latest insights"**
- White section with a 1px hairline top border.
- Eyebrow 12px above the h2; the h2 sits 48px above the grid.
- **All insights** sits 32px below the grid: left-aligned on phones, right-aligned from 1024px.

**Article page**
- Section padding-top 48px (phone) / 64px (desktop), padding-bottom 64/96px.
- One column, `max-width:720px; margin-inline:auto`. It holds the breadcrumb, h1, byline, body and More insights, so their left edges align.
- Vertical rhythm:
  - breadcrumb, then 24px, h1, then 16px, byline, then 48px, body;
  - body h2 margin 48px top, 16px bottom;
  - p margin-bottom 24px;
  - ul padding-left 24px, items 8px apart, 24px below the list.
- More insights: 64px margin-top, 48px padding-top, 1px hairline top border.
- At 1280px the column is centered in the container: 720px of text, never stretched.

Nothing scrolls sideways at 390px.

## Design tokens
**Approach:** plain CSS. Tokens live in `src/styles/theme.css` (mirrored in `src/theme/tokens.ts`). Component classes live in `global.css`.
- System fonts only. No dark theme. No new tokens.
- No `style=` attributes and no inline scripts, except the single build-written `<script type="application/ld+json">` data block.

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
- lead 21, body 18 (line-height 1.6), small 15.

**New uses of the scale**
- Card title (h2 or h3): 22/30 serif 600.
- Article body h2 and the "More insights" h2: `.article-body h2` 28/36 serif 600 on all sizes.
- Article p and li: `--text-body` with line-height 1.6 (18px desktop, 17px phone).
- Date, byline, breadcrumb and "N min read": `--text-small`, muted.

**Theme color meta:** `#0B1F3A`.

**Contrast pairs**

| foreground hex | background hex | use | size (normal, large or ui) |
|---|---|---|---|
| #0B1F3A | #FFFFFF | headings, nav links, card titles (article card title links), article h1 and h2, More insights h2 | normal |
| #0B1F3A | #F2F7F7 | headings on pale | normal |
| #2B3645 | #FFFFFF | body, input text, card descriptions, article paragraphs and list items | normal |
| #2B3645 | #F2F7F7 | body on pale | normal |
| #556275 | #FFFFFF | muted text, placeholder, Required tag, card date, N min read, byline, breadcrumb separators and current title, Contact location line | normal |
| #556275 | #F2F7F7 | muted on pale, Built on mono line | normal |
| #556275 | #E6EBF1 | disabled button text | normal |
| #17696A | #FFFFFF | links, eyebrows (INSIGHTS on Home), secondary button label and border, breadcrumb links, article inline links, More insights links, All insights, card title hover | normal |
| #115455 | #FFFFFF | link hover in article and breadcrumb | normal |
| #17696A | #F2F7F7 | links and eyebrows on pale | normal |
| #17696A | #FFFFFF | check icons, focus ring, focused input border, nav current underline, All insights arrow icon | ui |
| #17696A | #E6F2F2 | Open source tag, icon tiles, secondary button hover | normal |
| #FFFFFF | #17696A | primary button label, step numerals | normal |
| #FFFFFF | #115455 | primary button label hover | normal |
| #1F8A8A | #FFFFFF | diagram arrows, step line | ui |
| #1F8A8A | #F2F7F7 | diagram arrows on pale | ui |
| #1F8A8A | #0B1F3A | diagram arrows on navy | ui |
| #7A8699 | #FFFFFF | form control and filter borders | ui |
| #17696A | #F2F7F7 | focus ring on pale | ui |
| #FFFFFF | #0B1F3A | page-band h1 (Insights), navy body, selected filter | normal |
| #FFFFFF | #071528 | CTA band, footer text | normal |
| #FFFFFF | #102A4C | dark diagram labels, deliverable cards | normal |
| #FFFFFF | #304158 | hero h1 over photo | large |
| #B8C4D6 | #304158 | hero value prop over photo | normal |
| #5FC4C4 | #304158 | hero eyebrow over photo | normal |
| #B8C4D6 | #0B1F3A | page-band lead (Insights lead) | normal |
| #B8C4D6 | #071528 | footer tagline, footer location line, copyright | normal |
| #B8C4D6 | #102A4C | capability descriptions | normal |
| #5FC4C4 | #0B1F3A | page-band eyebrow INSIGHTS and PRODUCTS, links on navy | normal |
| #5FC4C4 | #071528 | footer headings, footer links (incl. Insights) | normal |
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

**Buttons, header, page band, form, footer, CtaBand, Products components:** as now.

**ArticleCard** (`.card .article-card`)
- Existing card style: white, 1px `#E3E8EF` border, radius 12px, `--shadow-card`.
- Contents:
  - `<time dateTime="2026-12-02">` date;
  - the title heading (prop `level`: h2 on `/insights`, h3 on Home) wrapping a `<Link>`;
  - `<p>` description;
  - `<p>` "N min read".
- Title link states:
  - default navy, no underline;
  - hover: `#17696A`, underlined, and the card gets `--shadow-card-hover`;
  - focus-visible: focus ring on the link;
  - active: `#115455`.
- The link's hit area is padded to at least 44px tall.
- No disabled or loading state.

**Text link (All insights, More insights items, breadcrumb links, article inline links)**
- `#17696A`, underlined, hover `#115455`, focus-visible ring.
- Inline-flex, min-height 44px; inline body links rely on line-height 1.6.
- **All insights** has a trailing 16px arrow icon (`aria-hidden`).

**Breadcrumb**
- `<nav aria-label="Breadcrumb"><ol>` inline flex-wrap, 8px gap. The `/` separators are `aria-hidden`.
- The last item is a span with `aria-current="page"`.

**Byline:** `<p class="byline">`, muted small, with U+00B7 separators.

**ArticleBody:** renders h2, p and ul blocks, and splits `[words](path)` into `<Link>`. No `dangerouslySetInnerHTML`.

**More insights:** `<ul>` with no bullets, items 16px apart. Each item is the title link followed by the muted date on the next line.

**Pillar "Learn more" link:** visible "Learn more", plus `<span className="visually-hidden"> about {title}</span>`.

## Accessibility
- **Landmarks:** skip link, `<header>`, `<nav aria-label="Main">`, `<main id="main" tabIndex=-1>`, `<footer>`. The breadcrumb is a second `<nav aria-label="Breadcrumb">`.
- **Headings (one h1 per page, nothing skipped)**
  - `/insights`: h1 "Insights", an h2 per card title, the CTA band h2.
  - Article: h1 title, body h2s, h2 "More insights", the CTA band h2.
  - Home: h2 "Latest insights" with h3 card titles, then the CTA band h2.
- **Accessible names:** "Learn more about AI Enablement", "Learn more about Training", "Learn more about Custom Development".
- **Current page:** the current nav item has `aria-current="page"` and an underline, so it does not rely on color alone. Body links are underlined.
- **Dates:** in `<time>` elements.
- **Icons:** `aria-hidden`.
- **Keyboard:** tab order follows the visual order. The Menu button is a `<button aria-expanded>` and Escape closes it.
- **Motion:** `prefers-reduced-motion` removes transitions and transforms.
- **Language:** `<html lang="en">`.
- **Banned words:** "example", "examples" and "illustrative" must not appear in UI copy, aria-labels, alt text, titles or meta descriptions. Exempt: the article bodies, copied verbatim from the task.

## Content and microcopy
**Menu:** Services, Products, Systems, Training, Engagements, Insights, About, Contact; button **Book a consultation**. The footer uses the same order.

**Location line:** "Based in Milwaukee, Wisconsin. Working with clients across the US."

**Insights copy**
- Page band: eyebrow "INSIGHTS", h1 "Insights", lead "Practical, evidence-driven thinking on putting AI to work."
- Home section: eyebrow "INSIGHTS", h2 "Latest insights", link **All insights**.
- Card: "December 2, 2026", the title, the description, "N min read".
- Article: breadcrumb "Home / Insights / <title>", byline "By John Platais · December 2, 2026 · N min read", h2 "More insights".
- Article texts: exactly as in the task, stored in `src/content/insights.ts`.
- Reading time: `ceil(words/220)`.

**Titles (description unchanged unless given)**
| Page | Title | Description |
|---|---|---|
| `/` | "Milwaukee AI Consulting & Custom AI Development \| The Bayes Group" | "Evidence-driven AI consulting, training and custom development for businesses in Milwaukee and across the US, led by a credentialed data scientist." |
| `/services` | "AI Consulting Services \| The Bayes Group" | unchanged |
| `/systems` | "Agentic AI Systems Engineering \| The Bayes Group" | unchanged |
| `/training` | "AI Training for Executives and Teams \| The Bayes Group" | unchanged |
| `/engagements` | "AI Consulting Engagements for SMBs and Enterprise \| The Bayes Group" | unchanged |
| `/about` | "About The Bayes Group \| Milwaukee AI Consultancy" | "Meet the founder of The Bayes Group, an AI consultancy based in Milwaukee, Wisconsin, and the values that guide our work." |
| `/contact` | "Contact The Bayes Group \| Book an AI Consultation" | "Book a consultation with The Bayes Group in Milwaukee, Wisconsin, or remotely, and get a reply within one business day." |
| `/products` | "Posterra: Open-Source AI Control Plane \| The Bayes Group" | unchanged |
| `/insights` | "AI Insights for Business Leaders \| The Bayes Group" | "Practical, evidence-driven articles on putting AI to work: measuring ROI, controlling AI spend and writing an AI policy your team will follow." |
| Article | "<article title> \| The Bayes Group" | the article description |
| 404 | unchanged | unchanged |

**Head tags on every prerendered page**
- og:image `https://thebayesgroup.com/images/og-card.png` (1200×630), og:image:alt "The Bayes Group: evidence-driven AI, built for your business".
- twitter:card `summary_large_image`. twitter:title, twitter:description and twitter:image mirror the og values.
- og:type `article` on articles, `website` elsewhere.
- Icons: favicon.svg, favicon.ico (48x48) and apple-touch-icon.png.
- theme-color `#0B1F3A`.
- 404: `<meta name="robots" content="noindex">` and no canonical.

**Everything else** (Products, Systems, About, Contact form and all other copy) is unchanged. In particular:
- The Home page keeps its Posterra panel (tag "Open source", name "Posterra", highlights, GitHub button, **More about Posterra** link and screenshot) in the "What we build" section.
- The About page keeps the "Leadership" eyebrow above the Founder heading.
- The contact email stays info@thebayesgroup.com (Contact band, footer and mailto).
