export const POSTERRA_DEMO_URL = 'https://demo.thebayesgroup.com/';

export const POSTERRA = {
  tag: 'Open source · Apache-2.0',
  name: 'Posterra',
  subtitle: 'The control plane for all AI use',
  description: 'Most organizations already use AI in dozens of places: sanctioned chatbots, shadow SaaS apps, scripts calling model APIs directly, and agents built by enthusiastic citizen developers. Few can say what it all costs, who owns which agent, or what data it touches.',
  description2: 'Posterra gives people a safe place to build, and gives IT one place to run all of it.',
  github: {
    href: 'https://github.com/capacityspclst/posterra',
    label: 'View Posterra on GitHub',
  },
  image: {
    src: '/images/posterra-ai-ledger-2026-12.png',
    width: 1300,
    height: 1000,
    alt: 'Posterra AI ledger: every AI cost charged to a cost center',
  },
};

export const AUDIENCE = [
  {
    title: 'For builders',
    items: [
      'Drag-and-drop agents in Posterra Studio, a locked-down Langflow',
      'Approved components, templates and connectors only',
      'One gateway key per agent, with models switched behind the scenes',
      'Local open models, or frontier models where allowed',
    ],
  },
  {
    title: 'For IT, security and finance',
    items: [
      'Every AI app, agent and call in one inventory',
      'Policies that block or redact sensitive data before a model sees the prompt',
      'One ledger of every AI cost, charged back to cost centers',
      'Compliance evidence packs from runtime records, not spreadsheets',
    ],
  },
];

export const INSIDE = [
  {
    heading: 'Build',
    items: [
      { name: 'Posterra Studio', text: 'A visual agent builder with single sign-in and an approved catalog.' },
      { name: 'AI gateway', text: 'LiteLLM with model aliases, fallbacks, budgets and keys, for local models and 12 cloud providers.' },
      { name: 'Connector Hub', text: 'Entra ID, ServiceNow, Workday, Salesforce, any REST API or MCP server, as governed tools.' },
    ],
  },
  {
    heading: 'See',
    items: [
      { name: 'AI estate', text: 'Find every AI app people use, sanctioned or not.' },
      { name: 'AI ledger', text: 'One monthly bill with chargeback, GPU cost per token, seats and FOCUS export.' },
      { name: 'Observability', text: 'OpenTelemetry traces, Grafana, Langfuse and alerts.' },
    ],
  },
  {
    heading: 'Govern',
    items: [
      { name: 'Policies', text: 'Rules on Open Policy Agent at the gateway and at connector actions, replayed on past calls before they go live.' },
      { name: 'Agent inventory', text: 'Risk scores, owners, quarterly attestation and a kill switch.' },
      { name: 'Compliance', text: 'Signed evidence packs for the EU AI Act, ISO/IEC 42001 and NIST AI RMF.' },
    ],
  },
];

export const GALLERY = [
  {
    src: '/images/posterra-policies-2026-12.png',
    width: 1300,
    height: 730,
    alt: 'Posterra policies: rules checked before every model call and connector action',
    caption: 'Policies: block, redact or log, and replay each policy on past calls first.',
  },
  {
    src: '/images/posterra-savings-2026-12.png',
    width: 1300,
    height: 1000,
    alt: 'Posterra savings: shadow tests of cheaper models on real calls',
    caption: 'Savings: shadow-test a cheaper or local model on real calls before switching.',
  },
];

export const RUNS = {
  heading: 'Runs where you do',
  text: 'One Helm chart. The same chart runs on a laptop, an NVIDIA DGX Spark, or Azure Kubernetes Service and any other Kubernetes cluster.',
  builtOn: 'Built on Langflow, LiteLLM, Open Policy Agent, Keycloak, OpenTelemetry and Kubernetes',
};
