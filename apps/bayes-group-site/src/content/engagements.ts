// Engagement offerings (Phase 3). Approved by the founder 2026-12-04 (D4, docs/commercial-engagements.md); changes need approval again.
// Durations are indicative. No prices, staffing levels, service levels or guaranteed results.
// Reconciles the earlier Jumpstart / Build / Partner / Enterprise tiers with the brief's ten offerings.
import type { IconName } from '../components/Icons';

export type Stage = 'start' | 'build' | 'run';

export type Offering = {
  id: string;
  /** Old /engagements#anchor ids that should still land here. */
  aliases: string[];
  name: string;
  stage: Stage;
  icon: IconName;
  duration: string;
  idealCustomer: string;
  problem: string;
  scope: string;
  deliverables: string[];
  responsibilities: string[];
  outcome: string;
  next: { label: string; to: string };
  service?: string;
};

export const ENGAGEMENTS_INTRO =
  'Fixed-scope engagements to start, accelerators to build, and monthly support to run. Durations are indicative; every engagement is scoped with you before it begins.';

export const STAGES: { id: Stage; title: string; text: string }[] = [
  { id: 'start', title: 'Start', text: 'Find out where AI pays off, what you spend and where the risk is.' },
  { id: 'build', title: 'Build', text: 'Turn the plan into working systems in your environment.' },
  { id: 'run', title: 'Run', text: 'Keep it led, governed and improving, month by month.' },
];

export const OFFERINGS: Offering[] = [
  // ---------------- Start ----------------
  {
    id: 'executive-ai-workshop',
    aliases: [],
    name: 'Executive AI Workshop',
    stage: 'start',
    icon: 'users',
    duration: 'Half day or full day',
    idealCustomer: 'leadership teams starting or resetting their AI plans.',
    problem: 'Leaders hear conflicting claims about AI and need a shared, realistic view before they commit budget.',
    scope: 'A facilitated session on what AI can and cannot do today, the opportunities in your business, and the risks and governance that come with them.',
    deliverables: ['A session built around your industry and goals', 'Live demonstrations', 'A shortlist of opportunities from the room', 'Risk and governance discussion', 'A written summary with next steps'],
    responsibilities: ['The decision-makers attend', 'A short questionnaire before the session'],
    outcome: 'A leadership team aligned on where to look first.',
    next: { label: 'AI Opportunity Assessment', to: '#ai-opportunity-assessment' },
    service: 'fractional-ai-leadership',
  },
  {
    id: 'ai-opportunity-assessment',
    aliases: [],
    name: 'AI Opportunity Assessment',
    stage: 'start',
    icon: 'target',
    duration: '1 to 2 weeks',
    idealCustomer: 'organizations that want to know where AI fits before spending on it.',
    problem: 'There are plenty of ideas and no basis for choosing between them.',
    scope: 'Interviews with process owners, a review of your data and systems, an opportunity inventory and a ranked shortlist.',
    deliverables: ['AI readiness assessment', 'Opportunity inventory', 'Prioritized use cases', 'An initial business case for the top use case', 'Recommended next steps'],
    responsibilities: ['Time with the owners of the processes in scope', 'Descriptions or samples of the relevant data'],
    outcome: 'A ranked list of AI opportunities, with a business case for the first.',
    next: { label: 'AI Strategy Jumpstart', to: '#ai-strategy-jumpstart' },
    service: 'fractional-ai-leadership',
  },
  {
    id: 'ai-spend-governance-assessment',
    aliases: [],
    name: 'AI Spend & Governance Assessment',
    stage: 'start',
    icon: 'gauge',
    duration: '2 to 4 weeks',
    idealCustomer: 'organizations whose AI spend or number of AI tools has grown without a plan.',
    problem: 'Nobody can see total AI spend, who owns which tool or agent, or what data reaches which model.',
    scope: 'An inventory of AI tools, agents and keys, a spend baseline, model usage analysis and a risk review, ending in a prioritized plan.',
    deliverables: ['AI tool and agent inventory', 'AI spend baseline and model usage analysis', 'Cost opportunities, including routing and caching', 'Risk assessment', 'Governance and policy recommendations', 'Implementation roadmap'],
    responsibilities: ['Billing exports or read access to AI vendor accounts', 'A contact in IT and one in finance'],
    outcome: 'You know what you spend on AI, where the risk is, and what to fix first.',
    next: { label: 'Posterra Implementation', to: '#posterra-implementation' },
    service: 'ai-finops-governance',
  },
  // ---------------- Build ----------------
  {
    id: 'ai-strategy-jumpstart',
    aliases: ['jumpstart'],
    name: 'AI Strategy Jumpstart',
    stage: 'build',
    icon: 'rocket',
    duration: '2 to 4 weeks',
    idealCustomer: 'organizations ready to commit to AI and needing a plan leadership can fund.',
    problem: 'Priorities are known but there is no strategy, architecture or investment case behind them.',
    scope: 'Strategy, roadmap and target architecture for your top opportunities, with a first prototype where it helps the decision.',
    deliverables: ['AI strategy', 'Prioritized roadmap', 'Architecture recommendations', 'A first prototype, where it helps the decision', 'Investment recommendations'],
    responsibilities: ['An executive sponsor', 'Time with process owners', 'Access to data for the prototype'],
    outcome: 'A strategy and roadmap leadership can fund.',
    next: { label: 'Agentic AI Accelerator', to: '#agentic-ai-accelerator' },
    service: 'fractional-ai-leadership',
  },
  {
    id: 'agentic-ai-accelerator',
    aliases: ['build'],
    name: 'Agentic AI Accelerator',
    stage: 'build',
    icon: 'agent',
    duration: '4 to 8 weeks',
    idealCustomer: 'a team with one manual workflow worth automating.',
    problem: 'A process eats hours of manual work, and pilots so far have not reached production.',
    scope: 'One workflow, end to end, built and deployed in your environment. Larger multi-system programs are scoped individually.',
    deliverables: ['The workflow defined, with success measures', 'A working agent or automation', 'Integration components', 'Evaluation criteria and test set', 'Security and governance review', 'Deployment and operating recommendations'],
    responsibilities: ['A process owner who can make decisions', 'Access to the systems involved and test data', 'Someone to own the system afterwards'],
    outcome: 'One workflow automated, measured and ready to run.',
    next: { label: 'Managed AI Engineering', to: '#managed-ai-engineering' },
    service: 'agentic-ai-engineering',
  },
  {
    id: 'private-ai-deployment',
    aliases: [],
    name: 'Private AI Deployment',
    stage: 'build',
    icon: 'lock',
    duration: 'Scoped with you',
    idealCustomer: 'organizations that need models on their own infrastructure for data, cost or control reasons.',
    problem: 'Sensitive data, cost or policy rules out sending everything to a public model API.',
    scope: 'Local or private models deployed on your infrastructure behind one gateway, secured and documented.',
    deliverables: ['Infrastructure assessment', 'Deployment architecture', 'Model integration behind one gateway', 'Security configuration', 'Operational documentation'],
    responsibilities: ['Infrastructure access', 'Review by your security team'],
    outcome: 'Private models in production, under your control.',
    next: { label: 'Managed AI Engineering', to: '#managed-ai-engineering' },
    service: 'agentic-ai-engineering',
  },
  {
    id: 'posterra-implementation',
    aliases: [],
    name: 'Posterra Implementation',
    stage: 'build',
    icon: 'layers',
    duration: 'Typically 2 to 4 weeks for a first deployment',
    idealCustomer: 'IT and platform teams adopting Posterra.',
    problem: 'Posterra is ready to try, but production needs Kubernetes, single sign-on, model providers, connectors and policies set up.',
    scope: 'Posterra deployed, configured and connected to your identity provider, models and business systems, with your team trained.',
    deliverables: ['Deployment', 'Configuration', 'Integration with your systems', 'Operational dashboards', 'Governance configuration', 'Knowledge transfer'],
    responsibilities: ['A Kubernetes cluster or a server for one', 'An identity-provider administrator', 'Accounts with the model providers you choose'],
    outcome: 'Posterra running, connected and owned by your team.',
    next: { label: 'Managed AI Operations', to: '#managed-ai-operations' },
    service: 'posterra-implementation',
  },
  // ---------------- Run ----------------
  {
    id: 'fractional-chief-ai-officer',
    aliases: [],
    name: 'Fractional Chief AI Officer',
    stage: 'run',
    icon: 'compass',
    duration: 'Monthly, for an agreed term',
    idealCustomer: 'organizations that need senior AI leadership without a full-time executive.',
    problem: 'AI decisions are piling up and nobody senior owns them.',
    scope: 'An agreed number of days each month leading your AI strategy, decisions and delivery.',
    deliverables: ['Strategic AI leadership', 'Ownership of the AI roadmap', 'Technology and vendor evaluation', 'Executive advisory', 'Governance guidance', 'Oversight of engineering delivery'],
    responsibilities: ['An executive sponsor', 'A seat in the relevant leadership meetings', 'Agreed time each month'],
    outcome: 'Senior AI leadership, without a full-time hire.',
    next: { label: 'Talk about fit', to: '/contact' },
    service: 'fractional-ai-leadership',
  },
  {
    id: 'managed-ai-operations',
    aliases: [],
    name: 'Managed AI Operations',
    stage: 'run',
    icon: 'refresh',
    duration: 'Monthly, after setup',
    idealCustomer: 'organizations that want AI spend and governance kept current without building a team for it.',
    problem: 'The inventory, budgets and policies set up once go stale as new tools and agents arrive.',
    scope: 'We run your AI spend and governance each month, on Posterra or on the tools you already have.',
    deliverables: ['Monthly spend review and chargeback', 'Inventory and owner upkeep', 'Policy updates', 'Model and routing updates', 'Compliance evidence refresh'],
    responsibilities: ['A named owner on your side', 'Continued access to the systems in scope'],
    outcome: 'AI spend and governance that stay current.',
    next: { label: 'Talk about fit', to: '/contact' },
    service: 'ai-finops-governance',
  },
  {
    id: 'managed-ai-engineering',
    aliases: ['partner'],
    name: 'Managed AI Engineering',
    stage: 'run',
    icon: 'wrench',
    duration: 'Monthly, for an agreed term',
    idealCustomer: 'teams with AI systems in production that need to keep improving.',
    problem: 'After launch, models drift, costs creep and the backlog of improvements grows.',
    scope: 'Ongoing engineering on the AI systems you run: monitoring, evaluation, fixes and improvements.',
    deliverables: ['AI engineering support', 'Monitoring and evaluation', 'Platform and cost optimization', 'Improvements to systems in production', 'A quarterly roadmap review'],
    responsibilities: ['A product owner who sets priorities', 'Access to the systems and their telemetry'],
    outcome: 'AI systems that keep improving after launch.',
    next: { label: 'Talk about fit', to: '/contact' },
    service: 'agentic-ai-engineering',
  },
];

export const ENTERPRISE = {
  id: 'enterprise',
  heading: 'Enterprise programs',
  text: 'Larger organizations combine these into one program: several workflows or systems, a governance framework and security reviews, scoped and phased with you.',
  cta: { label: 'Talk to us about enterprise', to: '/contact' },
};

export const NOT_SURE = {
  text: 'Not sure which fits?',
  link: { label: 'Talk to us', to: '/contact' },
};

export function getOffering(id: string): Offering | undefined {
  return OFFERINGS.find((o) => o.id === id);
}

/*
 * Engagements timeline: the approved indicative durations above, drawn as bars (weeks).
 * weeks: [shortest, longest]. 'monthly' runs on for an agreed term; 'scoped' has no standard length.
 */
export type TimelineSpan = { kind: 'weeks'; weeks: [number, number] } | { kind: 'monthly' } | { kind: 'scoped' };

export const TIMELINE = {
  eyebrow: 'At a glance',
  heading: 'How long each engagement runs',
  intro: 'Indicative durations, in weeks. Every engagement is scoped with you before it begins.',
  maxWeeks: 8,
  spans: {
    'executive-ai-workshop': { kind: 'weeks', weeks: [0.1, 0.2] },
    'ai-opportunity-assessment': { kind: 'weeks', weeks: [1, 2] },
    'ai-spend-governance-assessment': { kind: 'weeks', weeks: [2, 4] },
    'ai-strategy-jumpstart': { kind: 'weeks', weeks: [2, 4] },
    'agentic-ai-accelerator': { kind: 'weeks', weeks: [4, 8] },
    'private-ai-deployment': { kind: 'scoped' },
    'posterra-implementation': { kind: 'weeks', weeks: [2, 4] },
    'fractional-chief-ai-officer': { kind: 'monthly' },
    'managed-ai-operations': { kind: 'monthly' },
    'managed-ai-engineering': { kind: 'monthly' },
  } as Record<string, TimelineSpan>,
};
