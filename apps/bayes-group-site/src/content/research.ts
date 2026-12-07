// "What the research says" (Phase 5). Findings R1-R10 of docs/research-shortlist.md, approved by the founder
// 2026-12-07 (the Gartner findings R11-R13 were dropped). Every figure was read at the publisher's own page or
// report on 2026-12-07; findings are in our own words, figures as published. Changes need the same checks:
// primary source only, exact figure, source and year named, no source presented as endorsing us.

export const RESEARCH_REVIEWED = { iso: '2026-12-07', label: 'December 7, 2026' };

export type ResearchItem = {
  /** Anchor on /insights and the shortlist ID (r1 = R1). */
  id: string;
  /** Who published it. */
  source: string;
  /** The report's own title. */
  report: string;
  /** Publication date as shown to readers. */
  date: string;
  /** The publisher's page or report. */
  href: string;
  /** The finding in one sentence, our words. */
  finding: string;
  /** The figures as published, with what they are based on. */
  detail: string;
  /** Why it matters to a business. */
  why: string;
  related: { label: string; to: string };
  /** A small figure of the published numbers, shown under the finding. Only figures already in `detail`. */
  figure?: ResearchFigure;
};

/** One bar: what is measured, its value on the figure's scale, and the figure as published. */
export type FigureBar = { label: string; value: number; display: string; focus?: boolean };

export type ResearchFigure =
  /** Bars against a common scale (percent unless `max` says otherwise); the `focus` bar is the point. */
  | { kind: 'bars'; caption?: string; max?: number; bars: FigureBar[] }
  /** Dates in order, each with what applies from then. */
  | { kind: 'dates'; dates: { iso: string; label: string; text: string }[] }
  /** NIST AI RMF: Govern runs across Map, Measure and Manage. */
  | { kind: 'functions'; across: string; steps: string[] };

export type ResearchTheme = { id: string; title: string; items: ResearchItem[] };

const MIT = {
  source: 'MIT NANDA',
  report: 'The GenAI Divide: State of AI in Business 2025',
  date: 'July 2025',
  href: 'https://mlq.ai/media/quarterly_decks/v0.1_State_of_AI_in_Business_2025_Report.pdf',
};

export const RESEARCH_THEMES: ResearchTheme[] = [
  {
    id: 'value',
    title: 'AI value and getting to production',
    items: [
      {
        id: 'r1',
        ...MIT,
        finding: 'Most organizations investing in generative AI see no measurable return.',
        detail:
          "MIT NANDA's preliminary 2025 study (more than 300 public AI initiatives, interviews at 52 organizations and 153 senior leaders) found 95% of organizations getting zero return, despite $30–40 billion of enterprise investment. It traces the gap to approach, with tools that don't learn or fit how people work, not to model quality.",
        why: 'Decide where AI should pay off before funding it, and measure the result from the start.',
        related: { label: 'Fractional AI Leadership', to: '/services/fractional-ai-leadership' },
        figure: { kind: 'bars', bars: [{ label: 'Organizations getting zero return from generative AI', value: 95, display: '95%', focus: true }] },
      },
      {
        id: 'r2',
        ...MIT,
        finding: 'Few custom AI tools make it from pilot to production.',
        detail: 'In the same study, only 5% of custom enterprise AI tools reached production.',
        why: 'Build for production from the first week: evaluation, tracing, an owner and a plan for running it.',
        related: { label: 'Agentic AI Engineering', to: '/services/agentic-ai-engineering' },
        figure: { kind: 'bars', bars: [{ label: 'Custom enterprise AI tools that reached production', value: 5, display: '5%', focus: true }] },
      },
      {
        id: 'r8',
        source: 'Stanford HAI',
        report: 'AI Index Report 2026',
        date: '2026',
        href: 'https://hai.stanford.edu/ai-index/2026-ai-index-report/economy',
        finding: 'Almost every organization now uses AI, but agents are still early.',
        detail:
          'The AI Index reports organizational AI adoption at 88% of surveyed organizations in 2025, up from 55% in 2023. Generative AI is used in at least one business function at 70% of organizations, while AI agent deployment is in the single digits across nearly all business functions.',
        why: 'Most of the value of agents is still ahead, for the teams that can run them reliably.',
        related: { label: 'Agentic AI Engineering', to: '/services/agentic-ai-engineering' },
        figure: {
          kind: 'bars',
          caption: 'Share of surveyed organizations',
          bars: [
            { label: 'Using AI, 2023', value: 55, display: '55%' },
            { label: 'Using AI, 2025', value: 88, display: '88%', focus: true },
            { label: 'Using generative AI in at least one function, 2025', value: 70, display: '70%' },
          ],
        },
      },
    ],
  },
  {
    id: 'shadow-ai',
    title: 'Shadow AI and agents',
    items: [
      {
        id: 'r3',
        ...MIT,
        finding: 'People use far more AI at work than their company has bought.',
        detail:
          "MIT NANDA's 2025 study found that while only 40% of companies had bought an official LLM subscription, workers at over 90% of the companies surveyed regularly used personal AI tools for work.",
        why: "You can't govern, secure or price AI you can't see.",
        related: { label: 'Posterra: see the AI people use', to: '/posterra/capabilities#observe' },
        figure: {
          kind: 'bars',
          caption: 'Share of companies surveyed',
          bars: [
            { label: 'Workers regularly use personal AI tools for work', value: 90, display: 'Over 90%', focus: true },
            { label: 'Bought an official LLM subscription', value: 40, display: '40%' },
          ],
        },
      },
      {
        id: 'r4',
        source: 'Microsoft',
        report: '2024 Work Trend Index',
        date: 'May 2024',
        href: 'https://www.microsoft.com/en-us/worklab/work-trend-index/ai-at-work-is-here-now-comes-the-hard-part',
        finding: 'Most people who use AI at work bring their own tools.',
        detail:
          "Microsoft's 2024 Work Trend Index, a survey of 31,000 knowledge workers in 31 markets, found 78% of AI users bringing their own AI tools to work.",
        why: 'An AI policy has to cover the tools people already use, not only the ones IT approved.',
        related: { label: 'AI FinOps & Governance', to: '/services/ai-finops-governance' },
        figure: { kind: 'bars', bars: [{ label: 'AI users bringing their own AI tools to work', value: 78, display: '78%', focus: true }] },
      },
      {
        id: 'r5',
        source: 'Microsoft',
        report: '2026 Work Trend Index',
        date: 'May 2026',
        href: 'https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization',
        finding: 'AI agents are multiplying, and they need managing like any other part of the workforce.',
        detail:
          "Microsoft's 2026 Work Trend Index (20,000 AI users in 10 countries) reports the number of active agents growing 15x year over year, and says IT should treat agents as managed entities with identities, permissions, policy enforcement and lifecycle management.",
        why: 'Every agent needs an owner, limits and a way to switch it off.',
        related: { label: 'Posterra: govern agents and keys', to: '/posterra/capabilities#govern' },
        figure: {
          kind: 'bars',
          caption: 'Active agents, a year earlier = 1x',
          max: 15,
          bars: [
            { label: 'A year earlier', value: 1, display: '1x' },
            { label: 'At the 2026 report', value: 15, display: '15x', focus: true },
          ],
        },
      },
    ],
  },
  {
    id: 'governance',
    title: 'Security and regulation',
    items: [
      {
        id: 'r6',
        source: 'IBM and Ponemon Institute',
        report: 'Cost of a Data Breach Report 2026',
        date: 'July 2026',
        href: 'https://www.ibm.com/reports/data-breach',
        finding: 'AI systems are now a breach target, and most of those hit had no proper access controls on their AI.',
        detail:
          "IBM's 2026 report (602 organizations, breaches between March 2025 and February 2026) found more than 20% of organizations reporting a breach that targeted AI models or applications, and 92% of the organizations with an AI-related breach lacked proper AI access controls. The average breach cost a record USD 4.99 million.",
        why: 'Access to models, keys and data needs the same controls as any other critical system.',
        related: { label: 'AI FinOps & Governance', to: '/services/ai-finops-governance' },
        figure: {
          kind: 'bars',
          bars: [
            { label: 'Organizations reporting a breach that targeted AI models or applications', value: 20, display: 'More than 20%' },
            { label: 'Organizations with an AI-related breach that lacked proper AI access controls', value: 92, display: '92%', focus: true },
          ],
        },
      },
      {
        id: 'r9',
        source: 'European Commission',
        report: 'EU AI Act and the AI Omnibus',
        date: 'July 2026',
        href: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
        finding: 'The EU AI Act applies in stages, and the dates are now set.',
        detail:
          'Bans on prohibited AI practices and AI-literacy duties have applied since 2 February 2025, and obligations for general-purpose AI models since 2 August 2025. After the AI Omnibus (in force 27 July 2026), the rules for high-risk systems listed in Annex III apply from 2 December 2027, and for AI in regulated products (Annex I) from 2 August 2028.',
        why: 'A record of how AI is used takes time to build, so start well before the deadline. This is a summary, not legal advice.',
        related: { label: 'Posterra: compliance evidence', to: '/posterra/capabilities#govern' },
        figure: {
          kind: 'dates',
          dates: [
            { iso: '2025-02-02', label: '2 February 2025', text: 'Prohibited practices banned; AI-literacy duties' },
            { iso: '2025-08-02', label: '2 August 2025', text: 'General-purpose AI models' },
            { iso: '2027-12-02', label: '2 December 2027', text: 'High-risk systems in Annex\u00a0III' },
            { iso: '2028-08-02', label: '2 August 2028', text: 'AI in regulated products (Annex\u00a0I)' },
          ],
        },
      },
      {
        id: 'r10',
        source: 'NIST',
        report: 'AI Risk Management Framework',
        date: 'January 2023',
        href: 'https://www.nist.gov/itl/ai-risk-management-framework',
        finding: 'The US reference framework for AI risk is voluntary and practical.',
        detail:
          "NIST's AI Risk Management Framework, released on 26 January 2023, is intended for voluntary use and is organized around four functions: Govern, Map, Measure and Manage. A Generative AI Profile followed on 26 July 2024, and NIST says the framework is being revised under the White House AI Action Plan.",
        why: 'It gives a business a shared structure for AI risk without waiting for regulation.',
        related: { label: 'AI FinOps & Governance', to: '/services/ai-finops-governance' },
        figure: { kind: 'functions', across: 'Govern', steps: ['Map', 'Measure', 'Manage'] },
      },
    ],
  },
  {
    id: 'cost',
    title: 'The cost of AI',
    items: [
      {
        id: 'r7',
        source: 'FinOps Foundation',
        report: 'State of FinOps 2026',
        date: '2026',
        href: 'https://data.finops.org/',
        finding: 'Managing AI spend has become standard practice for FinOps teams in two years.',
        detail:
          "The FinOps Foundation's State of FinOps 2026 (1,192 respondents, more than $83 billion in annual cloud spend) found 98% of respondents managing AI spend, up from 63% in 2025 and 31% in 2024. AI cost management is the number-one skill teams say they need to develop.",
        why: 'AI is now a budget line like cloud: it needs an owner, a forecast and chargeback.',
        related: { label: 'AI FinOps & Governance', to: '/services/ai-finops-governance' },
        figure: {
          kind: 'bars',
          caption: 'Respondents managing AI spend',
          bars: [
            { label: '2024', value: 31, display: '31%' },
            { label: '2025', value: 63, display: '63%' },
            { label: '2026', value: 98, display: '98%', focus: true },
          ],
        },
      },
    ],
  },
];

export const RESEARCH: ResearchItem[] = RESEARCH_THEMES.flatMap((t) => t.items);

export function getResearch(id: string): ResearchItem {
  const item = RESEARCH.find((r) => r.id === id);
  if (!item) throw new Error(`Unknown research finding ${id}`);
  return item;
}

/** One-line citations shown next to the pitch on other pages. */
export type ResearchCitation = { id: string; stat: string; text: string };

export const CITATIONS: Record<string, ResearchCitation> = {
  'fractional-ai-leadership': {
    id: 'r1',
    stat: '95%',
    text: "of organizations in MIT NANDA's 2025 study were getting zero return from generative AI, despite $30–40 billion of enterprise investment.",
  },
  'agentic-ai-engineering': {
    id: 'r2',
    stat: '5%',
    text: "of custom enterprise AI tools reached production in MIT NANDA's 2025 study.",
  },
  'ai-finops-governance': {
    id: 'r7',
    stat: '98%',
    text: "of respondents to the FinOps Foundation's State of FinOps 2026 now manage AI spend, up from 31% in 2024.",
  },
  posterra: {
    id: 'r3',
    stat: 'Over 90%',
    text: "of companies in MIT NANDA's 2025 study had workers using personal AI tools for work; only 40% had bought an official LLM subscription.",
  },
};
