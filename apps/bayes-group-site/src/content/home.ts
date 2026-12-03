export const HERO = {
  title: 'Evidence-driven AI, built for your business.',
  valueProp: 'We build custom AI systems for small and medium-sized businesses, and we help you see, control and cut the cost of all the AI you already use. A senior data scientist leads every engagement.',
  primary: { label: 'Book a consultation', to: '/contact' },
  secondary: { label: 'See how we build', to: '/systems' },
  posterra: { label: 'Creators of Posterra, the open-source control plane for all AI use', href: '#posterra' },
};

export const PILLARS = [
  {
    title: 'AI Enablement',
    description: 'We assess your data readiness, discover high-impact use cases, and create a clear AI roadmap. Our experts guide implementation and governance.',
    href: '/services#enablement',
  },
  {
    title: 'Training',
    description: 'Hands-on workshops and executive briefings teach your team the fundamentals and advanced techniques. Build internal AI capability sustainably.',
    href: '/services#training',
  },
  {
    title: 'Custom Development',
    description: 'We design and deliver production-grade AI solutions, from LLM-powered tools to predictive pipelines, integrated with your existing stack. We ensure seamless integration and knowledge transfer.',
    href: '/services#custom-development',
  },
  {
    title: 'AI Operations',
    description: 'We help you see, control and cut what you spend on AI: one inventory of every tool and agent, one monthly bill charged to teams, and policies that keep customer data out of prompts. Set up once, or run by us every month.',
    href: '/services#ai-operations',
  },
];

export const STEPS = [
  { title: 'Assess', description: 'We map your data, processes and goals to find where AI pays off.' },
  { title: 'Design', description: 'We define the solution, success metrics and a realistic plan.' },
  { title: 'Build', description: 'We develop, test and deploy working AI alongside your team.' },
  { title: 'Enable', description: 'We train your people so they own and extend what we built.' },
];

export const WHY_POINTS = [
  { title: 'Founder-led and credentialed', description: 'Every engagement is led by our founder, who holds an MS in Data Science and is a listed inventor on 35 US patents.' },
  { title: 'Hands-on builders', description: 'We roll up our sleeves to deliver working models, not just strategy.' },
  { title: 'Vendor-neutral advice', description: 'We recommend tools and platforms that best fit your goals.' },
  { title: 'Your team owns the result', description: 'We ensure knowledge transfer so you can maintain and extend solutions.' },
];

export const CTA_BAND = {
  heading: 'Ready to put AI to work?',
  button: { label: 'Book a consultation', to: '/contact' },
};

// New content additions for redesign
export const CREDIBILITY_POINTS = [
  'Founder-led, credentialed',
  'Vendor-neutral advice',
  'Built for small and medium-sized businesses',
  'Enterprise-grade governance',
];

export const AUDIENCE_PANELS = [
  {
    id: 'smb',
    title: 'Small and medium-sized businesses',
    text: 'Practical, right-sized AI with fast results. We build it with your team so your team owns it afterwards.',
    link: { label: 'See engagements', to: '/engagements' },
    photo: 'smb-owner',
    premium: false,
  },
  {
    id: 'enterprise',
    title: 'Enterprise',
    text: 'Founder-led delivery for multi-system and agentic programs across your organization. Governance, security reviews and responsible-AI policy come built in.',
    link: { label: 'Enterprise engagements', to: '/engagements#enterprise' },
    photo: 'enterprise-atrium',
    premium: true,
  },
];

export const SYSTEMS_BAND = {
  eyebrow: 'WHAT WE BUILD',
  heading: 'Systems built to be observed and sustained',
  link: { label: 'How we build systems', to: '/systems' },
};

export const CAPABILITIES = [
  {
    title: 'Agentic development',
    description: 'Agents that plan, use your tools and hand off to people for approval.',
  },
  {
    title: 'Multi-system architecture',
    description: 'AI that connects your CRM, ERP, data and documents instead of adding another silo.',
  },
  {
    title: 'Observable by design',
    description: 'Tracing, metrics, cost and evaluation dashboards from day one.',
  },
  {
    title: 'Sustainable to run',
    description: 'Runbooks, cost budgets, model-agnostic design and a team trained to own it.',
  },
];

export const OPERATE_STEP = {
  title: 'Operate & improve',
  description: 'We monitor, evaluate and improve what we built, or hand it to your team with runbooks.',
};

export const EXAMPLES_SECTION = {
  eyebrow: 'WHAT WE BUILD',
  heading: 'Systems we design, build and run',
};

export const EXAMPLES = [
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
    sustained: 'Data-quality and drift monitors, model retraining runbooks and an owner on the client\'s team.',
  },
  {
    industry: 'Retail',
    name: 'Customer service copilot',
    challenge: 'Support staff search several systems to answer each question.',
    system: 'A retrieval-augmented assistant over the product catalog, order system and policies that drafts answers for staff.',
    sustained: 'Answer-quality evaluations, cost per conversation tracked, and guardrails reviewed monthly.',
  },
];

export const POSTERRA = {
  tag: 'Open source',
  name: 'Posterra',
  subtitle: 'The control plane for all AI use',
  description:
    'Build AI agents without code, and see, price and govern every AI call an organization makes. Posterra combines a locked-down agent builder, one AI gateway for local and cloud models, and a control plane for policy, cost, inventory and compliance, on open source in a single Helm chart that runs on a laptop, an NVIDIA DGX Spark or Azure Kubernetes Service.',
  highlights: [
    'Policies block or redact sensitive data before a model sees the prompt',
    'One ledger of every AI cost, charged back to cost centers',
    'Shadow-tests cheaper or local models on real calls before switching',
    'Evidence packs for the EU AI Act, ISO/IEC 42001 and NIST AI RMF',
  ],
  builtOn: 'Built on Langflow, LiteLLM, Open Policy Agent, Keycloak, OpenTelemetry and Kubernetes',
  link: { label: 'View Posterra on GitHub', href: 'https://github.com/capacityspclst/posterra' },
  image: { src: '/images/posterra-ai-ledger-2026-12.png', width: 1300, height: 813, alt: 'Posterra AI ledger: every AI cost charged to a cost center' },
};


