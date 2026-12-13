import { SITE_URL, SITE_NAME, PAGES, NOT_FOUND_PAGE, getPageMeta } from '../../src/seo';
import { ARTICLES } from '../../src/content/insights';

function sentenceCount(s: string): number {
  const m = s.trim().match(/[.!?](?=\s+[A-Z0-9"']|\s*$)/g);
  return m ? m.length : 0;
}

const PRODUCTS_DESCRIPTION =
  'Posterra is one open-source control plane for your AI ecosystem: build agents, connect local and cloud models, and observe, govern and optimize AI in one Helm chart.';

const EXPECTED_PAGES: Array<[string, string]> = [
  ['/', 'Milwaukee AI Consulting & Custom AI Development | The Bayes Group'],
  ['/services', 'AI Consulting Services | The Bayes Group'],
  ['/posterra', 'Posterra: Open-Source AI Control Plane | The Bayes Group'],
  ['/posterra/capabilities', 'Posterra Capabilities: Build, Connect, Observe, Govern, Optimize | The Bayes Group'],
  ['/posterra/architecture', 'Posterra Architecture, Deployment and Integrations | The Bayes Group'],
  ['/posterra/code', 'Posterra Code: Free AI Coding Agent for VS Code | The Bayes Group'],
  ['/posterra/starter-kits', 'Free AI Agent Starter Kits for Langflow | The Bayes Group'],
  ['/tools', 'Free AI Tools: Skill Builder and Agent Starter Kits | The Bayes Group'],
  ['/tools/skill-builder', 'Free AI Skill Builder for Claude, Codex, Copilot and Cursor | The Bayes Group'],
  ['/privacy', 'Privacy Notice | The Bayes Group'],
  ['/systems', 'Agentic AI Systems Engineering | The Bayes Group'],
  ['/training', 'AI Training for Executives and Teams | The Bayes Group'],
  ['/engagements', 'AI Consulting Engagements for SMBs and Enterprise | The Bayes Group'],
  ['/about', 'About The Bayes Group | Milwaukee AI Consultancy'],
  ['/contact', 'Contact The Bayes Group | Book an AI Consultation'],
  ['/insights', 'AI Insights for Business Leaders | The Bayes Group'],
  // Phase 3 pages
  ['/solutions', 'AI Solutions by Business Problem | The Bayes Group'],
  ['/industries', 'AI for Manufacturing, Financial and Professional Services | The Bayes Group'],
  ['/services/fractional-ai-leadership', 'Fractional Chief AI Officer and AI Strategy | The Bayes Group'],
  ['/services/ai-finops-governance', 'AI FinOps and AI Governance Services | The Bayes Group'],
  ['/services/agentic-ai-engineering', 'Agentic AI Engineering and Automation | The Bayes Group'],
  ['/services/posterra-implementation', 'Posterra Implementation and Support | The Bayes Group'],
];

const ARTICLE_PAGES: Array<[string, string]> = (ARTICLES as any[]).map((a) => [
  `/insights/${a.slug}`,
  `${a.title} | The Bayes Group`,
]);

const key = (p: [string, string]) => `${p[0]} => ${p[1]}`;

describe('seo metadata (src/seo.ts)', () => {
  test('site constants', () => {
    expect(SITE_URL).toBe('https://thebayesgroup.com');
    expect(SITE_NAME).toBe('The Bayes Group');
  });

  test('PAGES lists every page with its title', () => {
    const all = (PAGES as any[]).map((p) => [p.path, p.title] as [string, string]);
    const articleKeys = ARTICLE_PAGES.map(key);
    const articlePaths = ARTICLE_PAGES.map((a) => a[0]);
    // Main pages (eight existing pages plus /insights) with their new titles.
    // Phase 5: /insights/research is a page of its own, not an article.
    const main = all.filter((p) => !articlePaths.includes(p[0])).map(key).sort();
    expect(main).toEqual(EXPECTED_PAGES.map(key).sort());
    // Article entries, if PAGES lists them, carry "<article title> | The Bayes Group".
    for (const p of all.filter((x) => x[0].startsWith('/insights/') && x[0] !== '/insights/research')) {
      expect(articlePaths).toContain(p[0]);
      expect(articleKeys).toContain(key(p));
    }
  });

  test('NOT_FOUND_PAGE', () => {
    expect((NOT_FOUND_PAGE as any).path).toBe('/404');
    expect((NOT_FOUND_PAGE as any).title).toBe('Page not found | The Bayes Group');
  });

  test('systems description is about agentic, multi-system, observable and sustainable AI', () => {
    const d: string = (getPageMeta('/systems') as any).description;
    expect(d).toMatch(/agentic/i);
    expect(d).toMatch(/multi-system/i);
    expect(d).toMatch(/observ/i);
    expect(d).toMatch(/sustain/i);
  });

  test('products description is exact', () => {
    expect((getPageMeta('/posterra') as any).description).toBe(PRODUCTS_DESCRIPTION);
  });

  test('every description is unique and ends with a period; each is one sentence', () => {
    const all = [...(PAGES as any[]), NOT_FOUND_PAGE as any];
    const descs = all.map((p) => p.description as string);
    for (let i = 0; i < all.length; i++) {
      const d = descs[i];
      if (typeof d !== 'string' || d.trim().length < 20) {
        throw new Error(`Description for ${all[i].path} is missing or too short: ${JSON.stringify(d)}`);
      }
      if (!d.trim().endsWith('.')) {
        throw new Error(`Description for ${all[i].path} must end with a period: ${JSON.stringify(d)}`);
      }
      if (sentenceCount(d) !== 1) {
        throw new Error(`Description for ${all[i].path} must be exactly one sentence: ${JSON.stringify(d)}`);
      }
    }
    expect(new Set(descs).size).toBe(descs.length);
  });

  test.each([
    ['/', '/'],
    ['/services', '/services'],
    ['/services/', '/services'],
    ['/services#training', '/services'],
    ['/posterra', '/posterra'],
    ['/posterra/', '/posterra'],
    ['/posterra#posterra', '/posterra'],
    ['/systems', '/systems'],
    ['/systems/', '/systems'],
    ['/training?x=1', '/training'],
    ['/engagements', '/engagements'],
    ['/engagements#enterprise', '/engagements'],
    ['/about', '/about'],
    ['/contact', '/contact'],
  ])('getPageMeta(%s) returns the %s page', (input, expectedPath) => {
    const meta: any = getPageMeta(input);
    const page = (PAGES as any[]).find((p) => p.path === expectedPath);
    expect(page).toBeTruthy();
    expect(meta).toEqual(page);
  });

  test.each(['/does-not-exist', '/services/extra', '/systems/extra', '/posterra/extra', '/404'])(
    'getPageMeta(%s) returns NOT_FOUND_PAGE',
    (input) => {
      expect(getPageMeta(input)).toEqual(NOT_FOUND_PAGE);
    },
  );
});
