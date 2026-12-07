// Home page content. Section letters follow the transformation brief (A hero ... K conversion).
// Claims here must match docs/website-transformation-plan.md section 5 (claims register).

// A. Hero
export const HERO = {
  eyebrow: 'Evidence. Engineering. Impact.',
  title: 'AI that works. Evidence that proves it.',
  valueProp:
    'The Bayes Group designs, builds and operates intelligent systems that turn AI potential into measurable business value, for growing businesses and enterprise teams alike.',
  primary: { label: 'Explore our services', to: '/services' },
  secondary: { label: 'Discover Posterra', to: '/posterra' },
  chartCaption: 'Prior belief, new evidence, a sharper answer. Every engagement works this way.',
  legend: [
    { key: 'prior', label: 'What you believe today' },
    { key: 'evidence', label: 'Evidence from pilots and data' },
    { key: 'posterior', label: 'The decision it supports' },
  ],
};

// B. Credibility: the founder's record, attributed to him, not to the company.
export const CREDIBILITY = {
  heading: 'Founder-led, with a record behind it',
  items: [
    { figure: '35', label: 'US patents listing our founder as an inventor' },
    { figure: 'MS', label: 'in Data Science, University of Wisconsin-Oshkosh' },
    { figure: 'FinTech', label: 'and manufacturing: AI and data leadership' },
    { figure: 'Posterra', label: 'an open-source AI control plane he built' },
  ],
  note: 'These are the credentials of our founder, John Platais.',
  link: { label: 'His background', to: '/about' },
};

// C. Business outcomes
export const OUTCOMES = {
  eyebrow: 'What we help you do',
  heading: 'Start from the outcome, not the technology',
  items: [
    { title: 'Decide where AI pays off', text: 'Prioritized use cases with a business case before anything is built.', to: '/services/fractional-ai-leadership', service: 'Fractional AI Leadership' },
    { title: 'Automate repetitive work', text: 'Agents and workflows that take the routine and hand exceptions to people.', to: '/services/agentic-ai-engineering', service: 'Agentic AI Engineering' },
    { title: 'Make better decisions with your data', text: 'Forecasts, classification and decision support from the data you already have.', to: '/services/agentic-ai-engineering#supporting', service: 'Agentic AI Engineering' },
    { title: 'Control what you spend on AI', text: 'One view of every AI cost, charged to the teams that use it.', to: '/services/ai-finops-governance', service: 'AI FinOps & Governance' },
    { title: 'Reduce AI risk', text: 'Policies that keep sensitive data out of prompts, and an owner for every agent.', to: '/services/ai-finops-governance', service: 'AI FinOps & Governance' },
    { title: 'Move prototypes into production', text: 'Evaluation, tracing and runbooks so a pilot survives real users.', to: '/systems', service: 'How we build' },
    { title: "Build your team's AI capability", text: 'Training for executives, managers and engineers, built for the room.', to: '/training', service: 'Training' },
    { title: 'Reduce vendor dependence', text: 'Provider-neutral designs that run on local or cloud models.', to: '/systems', service: 'How we build' },
  ],
};

// D. Core capabilities: the service lines (Phase 3). Ids stay as the bento layout classes.
export const CAPABILITIES = {
  eyebrow: 'Services',
  heading: 'Four ways we help',
  items: [
    {
      id: 'ai-operations',
      title: 'AI FinOps & Governance',
      text: 'See, control and cut what you spend on AI: one inventory of every tool and agent, one monthly bill charged to teams, and policies that keep customer data out of prompts. Set up once, or run by us every month.',
      tags: ['Spend and chargeback', 'Data-protection policies', 'AI inventory'],
      to: '/services/ai-finops-governance',
      feature: true,
      image: { src: '/images/posterra-savings-2026-12.png', width: 1300, height: 813, alt: 'Posterra savings: ways to cut AI cost, including a cheaper model shadow-tested on real calls' },
    },
    {
      id: 'custom-development',
      title: 'Agentic AI Engineering',
      text: 'Working agents, automated workflows and assistants over your knowledge, connected to the systems you already run, evaluated, and handed over with the knowledge to own them.',
      tags: ['Agents', 'Automation', 'Integration'],
      to: '/services/agentic-ai-engineering',
      feature: false,
    },
    {
      id: 'enablement',
      title: 'Fractional AI Leadership',
      text: 'Senior AI leadership without a full-time hire: priorities, roadmap, vendor choices and governance.',
      tags: ['Strategy', 'Roadmap', 'Oversight'],
      to: '/services/fractional-ai-leadership',
      feature: false,
    },
    {
      id: 'training',
      title: 'Training',
      text: 'Executive briefings, team workshops and hands-on technical training.',
      tags: ['Executives', 'Teams', 'Engineers'],
      to: '/training',
      feature: false,
    },
  ],
  link: { label: 'All services', to: '/services' },
};

// E. Posterra
export const POSTERRA = {
  eyebrow: 'Our product',
  tag: 'Open source · Apache-2.0 · v0.6',
  name: 'Posterra',
  subtitle: 'One control plane for the AI your organization uses',
  description:
    'Posterra gives people a safe place to build agents and gives IT one place to see, price and govern AI calls: a locked-down agent builder, one gateway for local and cloud models, and a control plane for policy, cost, inventory and compliance, in a single Helm chart.',
  pillars: [
    { name: 'Build', text: 'Posterra Studio: a locked-down Langflow agent builder with single sign-in and an approved catalog.' },
    { name: 'Connect', text: 'One LiteLLM gateway for local models and 12 cloud providers; Connector Hub for Entra ID, ServiceNow, Workday, Salesforce, REST and MCP.' },
    { name: 'Observe', text: 'OpenTelemetry traces, Grafana and Langfuse, plus an AI estate that finds the AI apps people use.' },
    { name: 'Govern', text: 'Open Policy Agent rules that block or redact before a model sees the prompt; an agent inventory with owners and a kill switch.' },
    { name: 'Optimize', text: 'One ledger of AI cost with chargeback, and shadow tests of cheaper or local models on real calls.' },
  ],
  boundary:
    'Posterra sees the AI calls routed through its gateway and the tools it is connected to. Compliance evidence packs (EU AI Act, ISO/IEC 42001, NIST AI RMF) support an audit; they are not a certification.',
  image: { src: '/images/posterra-ai-ledger-2026-12.png', width: 1300, height: 813, alt: 'Posterra AI ledger: every AI cost charged to a cost center' },
  github: { label: 'View on GitHub', href: 'https://github.com/capacityspclst/posterra' },
  implement: { label: 'Implementation and support', to: '/services/posterra-implementation' },
  operate: { label: 'Have us run it for you', to: '/engagements#managed-ai-operations' },
  more: { label: 'More about Posterra', to: '/posterra' },
  diagram: {
    sources: { title: 'Your people and agents', items: ['Builders in Posterra Studio', 'AI agents', 'Apps and scripts'] },
    core: { title: 'Posterra', items: ['Gateway', 'Policies', 'Ledger', 'Inventory', 'Traces'] },
    models: { title: 'Models', items: ['Local open models', 'Cloud providers'] },
    systems: { title: 'Business systems', text: 'Connected through Connector Hub as governed tools' },
  },
};

// F. Past work: real systems the company has delivered (John, 2026-12-05), organizations not named.
export const PAST_WORK = {
  eyebrow: 'Past work',
  heading: 'Systems we have delivered',
  intro: 'Real systems we have built, described without naming the organizations involved.',
  items: [
    {
      industry: 'Professional services',
      name: 'Agentic document intake',
      challenge: 'Client documents arrive by email in many formats and are keyed in by hand.',
      system: 'Agents classify and extract each document into the practice-management system, with a person approving anything uncertain.',
      sustained: 'Every document is traced end to end, with an accuracy evaluation set and a weekly review queue.',
    },
    {
      industry: 'Manufacturing',
      name: 'Connected maintenance forecasting',
      challenge: 'Machine sensor data, the maintenance system and the ERP never talk to each other.',
      system: 'A forecasting pipeline that joins all three and schedules maintenance work orders.',
      sustained: "Data-quality and drift monitors, model retraining runbooks and an owner on the client's team.",
    },
    {
      industry: 'Retail',
      name: 'Customer service copilot',
      challenge: 'Support staff search several systems to answer each question.',
      system: 'A retrieval-augmented assistant over the product catalog, order system and policies that drafts answers for staff.',
      sustained: 'Answer-quality evaluations, cost per conversation tracked, and guardrails reviewed monthly.',
    },
  ],
};

// Kept under the earlier name for callers and tests that pin these three texts.
export const EXAMPLES = PAST_WORK.items;

// G. Delivery method
export const METHOD = {
  eyebrow: 'How we work',
  heading: 'From assessment to continuous improvement',
  steps: [
    { title: 'Assess', text: 'Map your data, processes and goals; find where AI pays off.' },
    { title: 'Design', text: 'Define the system, its success measures and a realistic plan.' },
    { title: 'Build', text: 'Develop, test and deploy working software alongside your team.' },
    { title: 'Enable', text: 'Train your people to own and extend what was built.' },
    { title: 'Operate', text: 'Run it with monitoring, budgets and runbooks, or hand it over.' },
    { title: 'Improve', text: 'Measure what happened, update the plan, go again.' },
  ],
  loopNote: 'Improve feeds the next assessment. That is the Bayesian part.',
  everyStage: ['Business alignment', 'Security review', 'Evaluation', 'Observability', 'Governance', 'Knowledge transfer'],
};

// H. Human and AI collaboration
export const COLLABORATION = {
  eyebrow: 'Our philosophy',
  heading: 'People and AI, each better for the other',
  text: 'AI is not going away, and it does not replace judgment. The systems we build give AI the drafting, searching and predicting, keep the decisions that matter with people, and use their feedback to make the AI better.',
  people: { title: 'People bring', items: ['Goals and context', 'Judgment on what matters', 'Approval of consequential actions', 'Feedback that corrects the system'] },
  ai: { title: 'AI brings', items: ['Speed on routine work', 'Search across everything you know', 'Predictions from your data', 'Consistency at volume'] },
};

// I. Founder perspective
export const FOUNDER = {
  eyebrow: 'Founder',
  name: 'John Platais',
  role: 'Founder & Principal',
  text: [
    'John founded The Bayes Group to bring evidence-driven engineering to organizations of every size.',
    'He has led machine-learning work in financial technology and enterprise AI and data platforms in manufacturing, is a listed inventor on 35 US patents, and built Posterra. He sets the standard every engagement is held to.',
  ],
  image: { src: '/images/founder-john-platais.jpg', srcSmall: '/images/founder-john-platais-320.jpg', alt: 'John Platais' },
  link: { label: 'About John and the company', to: '/about' },
};

// K. Conversion
export const CLOSING = {
  heading: "Let's turn your AI opportunity into something that works.",
  primary: { label: 'Book a consultation', to: '/contact' },
  paths: [
    { label: 'Try the Posterra demo', href: 'https://demo.thebayesgroup.com/', external: true },
    { label: 'Start from your problem', to: '/solutions' },
    { label: 'See training', to: '/training' },
  ],
};
