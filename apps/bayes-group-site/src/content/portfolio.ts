// Service portfolio (Phase 3). The four emphasized service lines follow the brief's commercial priorities.
// Approved by the founder 2026-12-04 (docs/service-portfolio.md, decision D4); changes need approval again.
// Nothing here states prices, staffing levels, service levels or guaranteed results.
import type { IconName } from '../components/Icons';

export type ServiceLine = {
  slug: string;
  /** Old /services#anchor ids that should still land on this line. */
  aliases: string[];
  title: string;
  eyebrow: string;
  icon: IconName;
  short: string;
  problem: string;
  audience: string[];
  deliver: { name: string; text: string; icon: IconName }[];
  deliverables: string[];
  outcomes: string[];
  situations: string[];
  posterra: { text: string; link?: { label: string; to: string } };
  /** Free tools that let a visitor try the work first. */
  tryFree?: { text: string; links: { label: string; to: string }[] };
  engagements: string[];
  related: string[];
  cta: string;
  pastWork?: string;
};

export const SERVICE_LINES: ServiceLine[] = [
  {
    slug: 'fractional-ai-leadership',
    aliases: ['enablement'],
    title: 'Fractional AI Leadership',
    eyebrow: 'Strategy and leadership',
    icon: 'compass',
    short: 'Senior AI leadership for organizations that need it before they need a full-time executive.',
    problem:
      'AI matters to your business, but nobody owns it. Vendors pitch tools, teams run pilots on their own, and there is no shared view of where AI should pay off, what it should cost or who decides.',
    audience: [
      'Owners and executives of growing businesses without an AI lead',
      'Enterprise teams that need a senior AI voice for a program or a transition',
      'CIOs and CTOs who want an independent view of their AI plans',
    ],
    deliver: [
      { name: 'Readiness and opportunity assessment', text: 'We review your data, processes, systems and goals, and list where AI can pay off.', icon: 'gauge' },
      { name: 'Use-case prioritization and business cases', text: 'Each candidate gets a value estimate, a cost estimate and a risk view, so the order is a decision, not a guess.', icon: 'target' },
      { name: 'Roadmap and operating model', text: 'Who owns AI, how projects are approved, measured and retired, and what to build, buy or leave alone.', icon: 'compass' },
      { name: 'Technology and vendor evaluation', text: 'Tools, models and platforms assessed against your requirements and your data, not their demos.', icon: 'scale' },
      { name: 'Governance guidance', text: 'AI policies and decision rights sized to your organization.', icon: 'shield' },
      { name: 'Delivery oversight', text: 'Review of the AI work your teams or vendors build: architecture, evaluation and readiness for production.', icon: 'eye' },
    ],
    deliverables: [
      'AI opportunity inventory',
      'Prioritized use cases with business cases',
      'AI roadmap',
      'Operating model and decision rights',
      'Technology and vendor assessments',
      'Executive briefings',
    ],
    outcomes: [
      'Clear AI investment priorities',
      'Less risk in what you build or buy',
      'Technology choices tied to business goals',
      'A roadmap your team can follow',
    ],
    situations: [
      'Choosing between AI platforms that all claim to do the same thing',
      'Deciding which processes to automate first',
      'Preparing an AI budget and policy for next year',
      'A board or owner asking what the AI plan is',
    ],
    posterra: {
      text: "If you run Posterra, its AI inventory and cost ledger give the roadmap a measured starting point. You don't need it for this service.",
    },
    engagements: ['executive-ai-workshop', 'ai-opportunity-assessment', 'ai-strategy-jumpstart', 'fractional-chief-ai-officer'],
    related: ['ai-finops-governance', 'agentic-ai-engineering'],
    cta: 'Talk about AI leadership',
  },
  {
    slug: 'ai-finops-governance',
    aliases: ['ai-operations'],
    title: 'AI FinOps & Governance',
    eyebrow: 'Run and govern',
    icon: 'gauge',
    short: 'See, control and cut what you spend on AI, with the policies and owners to keep it that way.',
    problem:
      'AI spend is spread across seats, add-ons, API keys and cloud bills that nobody adds up. Agents and tools appear without an owner, and nobody can say what data reaches which model.',
    audience: [
      'Finance and IT leaders who cannot see total AI spend',
      'Organizations where teams adopted AI tools on their own',
      'Teams facing EU AI Act, ISO/IEC 42001 or NIST AI RMF questions from customers or auditors',
    ],
    deliver: [
      { name: 'AI inventory and ownership', text: 'We find every AI tool, agent and API key in use, sanctioned or not, and give each one an owner.', icon: 'eye' },
      { name: 'AI spend tracking and chargeback', text: 'One monthly report of every AI cost, from seats and add-ons to API calls and GPUs, charged to the teams that use them.', icon: 'chart' },
      { name: 'Model cost benchmarking and routing', text: 'We shadow-test cheaper or local models on real calls, route work to them only when the answers hold up, and cache where it helps.', icon: 'gauge' },
      { name: 'Data-protection policies', text: 'Rules that block or redact customer data before a model ever sees the prompt.', icon: 'shield' },
      { name: 'Risk and compliance readiness', text: 'Risk reviews and evidence for the EU AI Act, ISO/IEC 42001 and the NIST AI RMF, drawn from what actually ran. Evidence supports an audit; it is not legal advice or a certification.', icon: 'doc' },
      { name: 'Setup or ongoing management', text: 'A one-time setup that hands the dashboards and runbooks to your team, or a monthly managed service with a spend review each month.', icon: 'refresh' },
    ],
    deliverables: [
      'AI tool and agent inventory with owners',
      'Monthly AI spend report and chargeback',
      'Model and routing recommendations',
      'Data-protection policies in force',
      'AI risk register',
      'Compliance evidence packs',
    ],
    outcomes: [
      'One view of every AI cost',
      'Spend charged to the teams that cause it',
      'Less unnecessary model use',
      'An owner for every agent and tool',
      'Evidence ready when customers or auditors ask',
    ],
    situations: [
      'Several teams paying for overlapping AI tools',
      'An API bill that grew faster than anyone planned',
      'A customer security questionnaire asking how you govern AI',
      'Agents built by enthusiasts that nobody owns',
    ],
    posterra: {
      text: 'Posterra provides the gateway, policies, cost ledger, inventory and evidence packs this service runs on. We can also work with the tools you already have.',
      link: { label: 'See Posterra', to: '/posterra' },
    },
    engagements: ['ai-spend-governance-assessment', 'posterra-implementation', 'managed-ai-operations'],
    related: ['posterra-implementation', 'fractional-ai-leadership'],
    cta: 'Talk about AI spend and governance',
  },
  {
    slug: 'agentic-ai-engineering',
    aliases: ['custom-development'],
    title: 'Agentic AI Engineering',
    eyebrow: 'Engineering and delivery',
    icon: 'agent',
    short: 'Working agents, automated workflows and AI systems connected to the software you already run.',
    problem:
      'Pilots demo well and then stall. They cannot reach the systems where the work happens, nobody can tell whether the answers are right, and nobody knows how to run them once the builders move on.',
    audience: [
      'Operations leaders with a manual, document- or email-heavy process',
      'Product and IT teams moving a prototype into production',
      'Organizations that want AI on their own infrastructure',
    ],
    deliver: [
      { name: 'AI agents and workflow automation', text: 'Agents that take the routine steps of a process and hand exceptions to people.', icon: 'agent' },
      { name: 'Assistants and copilots over your knowledge', text: 'Retrieval-augmented assistants that answer from your documents, catalogs and systems, and cite where each answer came from.', icon: 'book' },
      { name: 'Document processing', text: 'Classification and extraction of the documents that arrive by email, upload or scan, into the systems that need them.', icon: 'doc' },
      { name: 'Business system integration', text: 'Connections to ERP, CRM, ticketing and line-of-business systems through their APIs or MCP, with least-privilege access.', icon: 'network' },
      { name: 'Human approval and oversight', text: 'People approve consequential actions, and their corrections feed the next version.', icon: 'users' },
      { name: 'Evaluation and production readiness', text: 'Evaluation sets, tracing, budgets and runbooks, so the system can be trusted and run.', icon: 'gauge' },
    ],
    deliverables: [
      'Working software in your environment',
      'Integration components',
      'Evaluation set and quality dashboard',
      'Architecture documentation',
      'Runbooks',
      'Knowledge transfer to your team',
    ],
    outcomes: [
      'Less manual effort on routine work',
      'Faster processes',
      'Easier access to what your organization knows',
      'Automation your team can sustain',
    ],
    situations: [
      'Client documents keyed in by hand',
      'Support staff searching several systems for each answer',
      'Sensor, maintenance and ERP data that never meet',
      'A prototype that works for its builder and nobody else',
    ],
    posterra: {
      text: "Agents we build can run through Posterra's gateway and policies for tracing, cost and control. You don't need Posterra: we build on the stack you have.",
      link: { label: 'See Posterra', to: '/posterra' },
    },
    tryFree: {
      text: 'Want to see what an agent or a skill looks like before you commit? Build one in your browser and run it yourself.',
      links: [
        { label: 'Agent starter kits', to: '/posterra/starter-kits' },
        { label: 'Skill builder', to: '/tools/skill-builder' },
      ],
    },
    engagements: ['agentic-ai-accelerator', 'private-ai-deployment', 'managed-ai-engineering'],
    related: ['fractional-ai-leadership', 'ai-finops-governance'],
    cta: 'Talk about a workflow to automate',
    pastWork: 'We have delivered systems like these.',
  },
  {
    slug: 'posterra-implementation',
    aliases: [],
    title: 'Posterra Implementation & Support',
    eyebrow: 'Product services',
    icon: 'layers',
    short: 'Posterra deployed, connected and running in your environment, with your team able to own it.',
    problem:
      'Posterra is open source and you can run it yourself. Getting it into production still means a Kubernetes cluster, single sign-on, model providers, business connectors and policies to set up, and a team to learn it.',
    audience: [
      'IT and platform teams adopting Posterra',
      'Organizations that want Posterra run for them',
      'Teams that need Posterra connected to their own systems',
    ],
    deliver: [
      { name: 'Deployment', text: 'Posterra installed from its Helm chart on your Kubernetes, from a single server to managed cloud Kubernetes.', icon: 'layers' },
      { name: 'Configuration', text: 'Single sign-on, model providers, budgets and the approved catalog in Posterra Studio.', icon: 'wrench' },
      { name: 'Integration', text: 'Connector Hub links to Entra ID, ServiceNow, Workday, Salesforce, REST and MCP tools.', icon: 'network' },
      { name: 'Dashboards and policies', text: 'Cost, usage and quality dashboards, and the policies your data needs.', icon: 'chart' },
      { name: 'Customization', text: 'Components, templates and connectors for your own workflows.', icon: 'code' },
      { name: 'Training and support', text: 'Admin and builder training, runbooks and, if you want it, ongoing operation.', icon: 'graduation' },
    ],
    deliverables: [
      'A running Posterra deployment',
      'Single sign-on, models and budgets configured',
      'Connected business systems',
      'Dashboards and policies',
      'Admin and builder training',
      'Runbooks',
    ],
    outcomes: [
      'A governed place for people to build agents',
      'One gateway and one bill for AI calls',
      'A team that can operate Posterra',
    ],
    situations: [
      'A pilot of Posterra that needs to become production',
      'Citizen developers who need a safe place to build agents',
      'An IT team that wants one control point for AI calls',
    ],
    posterra: {
      text: 'Posterra is Apache-2.0 open source, currently at version 0.6. Our support covers what we deploy and agree with you; it is not a vendor service-level agreement.',
      link: { label: 'See Posterra', to: '/posterra' },
    },
    engagements: ['posterra-implementation', 'managed-ai-operations'],
    related: ['ai-finops-governance', 'agentic-ai-engineering'],
    cta: 'Talk about Posterra implementation',
  },
];

export function getServiceLine(slug: string): ServiceLine | undefined {
  return SERVICE_LINES.find((s) => s.slug === slug);
}

/** Supporting capabilities: delivered within the four lines, not marketed as separate offers. */
export const SUPPORTING = {
  id: 'supporting',
  heading: 'Also in our engineering practice',
  overviewHeading: 'Also in our practice',
  items: [
    { name: 'Applied data science and machine learning', text: 'Forecasting, classification, anomaly detection and optimization from the data you already have.', icon: 'chart' as IconName },
    { name: 'AI and data platform engineering', text: 'AI gateways, private and local model infrastructure, Kubernetes deployments and provider-neutral integration.', icon: 'database' as IconName },
    { name: 'LLMOps and MLOps', text: 'Tracing, evaluation, monitoring, lifecycle management and runbooks for AI in production.', icon: 'refresh' as IconName },
  ],
};

export const TRAINING_LINE = {
  id: 'training',
  title: 'AI Education & Workforce Enablement',
  text: 'Executive briefings, team workshops and hands-on technical training, fully customized and presented by trained, professional educators.',
  icon: 'graduation' as IconName,
  link: { label: 'See training', to: '/training' },
};

export const SERVICES_INTRO =
  'Four service lines, from senior AI leadership to engineering and to running the AI you already use. Start with any of them; they are built to connect.';
