// Posterra product pages (Phase 4). Every capability and integration here was checked against the Posterra
// repository (capacityspclst/posterra, main @ 9f997ff, version 0.6.0) and its docs. C15: the founder confirmed
// on 2026-12-04 that the listed capabilities were tested against real tenants and clusters.
// 2026-12-07 (founder): Posterra now marks some workflows Beta (its docs/feature-validation.md: checks against real
// provider accounts unfinished). Those capabilities carry `beta: true`, and the site no longer says every feature
// was tested against real systems.
// Rules (brief section 13): only shipped features are "Available"; planned work is "Roadmap" with no dates;
// never imply Posterra sees AI it is not connected to, or that it makes anyone compliant.
// `next: true` = merged to Posterra main after RELEASE.version, so it is in the source and docs but not yet in a
// release. When Posterra cuts its next release, bump RELEASE and drop the `next` flags.
import type { IconName } from '../components/Icons';

export const POSTERRA_DEMO_URL = 'https://demo.thebayesgroup.com/';
export const POSTERRA_REPO = 'https://github.com/capacityspclst/posterra';
const DOCS = `${POSTERRA_REPO}/blob/main/docs`;

/** The Posterra main commit this content was last checked against. ~/site-watch compares it with Posterra main
 *  and alerts when features, Beta labels or linked docs have changed since. Update it with every Posterra sync. */
export const POSTERRA_SYNCED = { commit: '70151fb', date: '2026-12-30' };

// Installation commands must match the published chart and namespace.
const RELEASE_VERSION = '0.7.2';
const INSTALL_GUIDE = `${POSTERRA_REPO}/blob/v${RELEASE_VERSION}/docs/install/README.md`;

export const LINKS = {
  demo: { label: 'Try the live demo', href: POSTERRA_DEMO_URL },
  github: { label: 'View source on GitHub', href: POSTERRA_REPO },
  docs: { label: 'Read the documentation', href: `${POSTERRA_REPO}#-documentation` },
  install: { label: 'Installation guide', href: INSTALL_GUIDE },
  migration: { label: 'Read the 0.8 migration guide', href: `${DOCS}/install/upgrade-and-remove.md` },
  changelog: { label: 'Release notes', href: `${POSTERRA_REPO}/blob/main/CHANGELOG.md` },
  license: { label: 'Apache License 2.0', href: `${POSTERRA_REPO}/blob/main/LICENSE` },
  licensing: { label: 'Licensing and third-party components', href: `${DOCS}/licensing.md` },
};

export const RELEASE = {
  version: RELEASE_VERSION,
  date: '2026-12-21',
  dateLabel: 'December 2026',
  title: 'Tested on a real install, and the fixes it found',
  maturity:
    'Posterra has not reached version 1.0. Features marked Beta pass Posterra’s own tests but still need checks against real provider accounts, and a minor release can still change settings or APIs. The release notes flag any upgrade step.',
  history: [
    { version: '0.7.2', text: 'Every browser test run against a real install, and the problems it found fixed; platform admins added from the console with only the Keycloak roles they need; a guide to My workspace.' },
    { version: '0.7.1', text: 'The agent builder reaches only Posterra’s own services, every release is installed on a fresh VM before it is announced, installer fixes for newer Ubuntu kernels and Helm 4, published server sizing.' },
    { version: '0.7.0', text: 'Coding agents governed through Posterra, Posterra Code for VS Code, and an organization’s own skill library, reviewed before anyone gets it.' },
    { version: '0.6.0', text: 'Budgets and forecasts, ways to save, value per use case, AI on cards and expenses, agents from other platforms, key governance, AI operations, the public demo.' },
    { version: '0.5.0', text: 'Renamed Posterra and licensed Apache-2.0; approvals before publishing, coding tools with approved keys, the executive report.' },
    { version: '0.4.0', text: 'AI estate and usage, the AI ledger, policies, agent inventory, savings, compliance evidence, Ask Posterra, My AI.' },
    { version: '0.3.0', text: 'OpenTelemetry tracing, alert destinations and the Health page.' },
    { version: '0.2.0', text: 'Twelve cloud providers behind the same aliases, the prompt record and the Connector Hub.' },
    { version: '0.1.0', text: 'One Helm chart from a laptop to a DGX Spark, Posterra Studio and the admin console.' },
  ],
};

export const HERO = {
  eyebrow: 'Posterra · Open source · Apache-2.0',
  title: 'One control plane for your AI ecosystem.',
  lead: 'Build, connect, observe, govern and optimize AI across your organization.',
  text: 'A locked-down agent builder, one gateway for local and cloud models, and one place to see, price and govern AI, in a single Helm chart on your own infrastructure.',
  image: {
    src: '/images/posterra-home-2026-12.png',
    width: 1300,
    height: 813,
    alt: 'Posterra Overview: calls through Posterra, policy actions, compliance coverage, agents needing attention, spend by cost centre and platform health',
  },
};

export const PROBLEM = {
  heading: 'AI is already everywhere. Nobody can see all of it.',
  text: [
    'Most organizations already use AI in dozens of places: sanctioned chat assistants, SaaS apps nobody approved, scripts calling model APIs directly, and agents built by enthusiastic teams. Few can say what it all costs, who owns which agent, or what data it touches.',
    'Posterra gives people a safe place to build, and gives IT, security and finance one place to run all of it.',
  ],
};

export type Status = 'available' | 'roadmap';

/** next: merged to Posterra main after the current release (see the note at the top).
 *  beta: Posterra marks this workflow Beta (docs/feature-validation.md in the Posterra repo): its checks against
 *  real provider accounts are not finished. Keep in step with `betaPages` in Posterra's portal/src/App.tsx. */
export type Capability = { name: string; text: string; doc?: string; beta?: boolean; next?: boolean };

export type Pillar = {
  id: string;
  name: string;
  icon: IconName;
  summary: string;
  capabilities: Capability[];
  roadmap: string[];
};

/** The capabilities Posterra marks Beta. */
export const BETA_NOTE = 'Shipped, and Posterra’s own tests pass; checks against real provider accounts are still to come.';
/** The capabilities merged after the current release. */
export const NEXT_NOTE = 'In Posterra’s source and documentation on GitHub, and part of the next release.';

export const PILLARS: Pillar[] = [
  {
    id: 'build',
    name: 'Build',
    icon: 'agent',
    summary: 'A safe place for people to build agents, with approved parts and a review before anything goes live.',
    capabilities: [
      { name: 'Posterra Studio', text: 'A visual agent builder (Langflow, themed and locked down) with single sign-on and a catalog of approved components, templates and connectors.', doc: `${DOCS}/architecture.md` },
      { name: 'Model aliases', text: 'Builders choose an alias; admins decide which local or cloud model answers it, with fallbacks, so models change without rebuilding agents.', doc: `${DOCS}/architecture.md`, beta: true },
      { name: 'Approval before publishing', text: 'A reviewer sees what an agent is for, what it is built from and the models and budget it would get, then approves it or asks for changes.', doc: `${DOCS}/approvals.md` },
      { name: 'Coding tools', text: 'Cline, Continue, Cursor and Claude Code work through Posterra with a key an admin approved, optionally requested through ServiceNow.', doc: `${DOCS}/coding-tools.md` },
      { name: 'Posterra Code', text: 'Posterra’s own coding agent for VS Code. Developers pick a ready-made skill, see the plan, and approve each change and command, with whatever models sit behind the gateway. A spend badge turns from green to red as they near their budget. It also works on its own with a personal Anthropic, OpenAI or Gemini key.', doc: `${DOCS}/posterra-code.md` },
      { name: 'Rules for coding agents', text: 'Admins choose the models for planning, editing and quick calls and the rules every coding agent follows. Policies check an agent’s commands, file writes and MCP tools before they run.', doc: `${DOCS}/ide-api.md` },
      { name: 'Skills for coding agents', text: 'An organization’s own skill library for Posterra Code. Each version names the groups that get it and is reviewed on Approvals before anyone has it. Admins set a guidance level for each group, and Posterra checks it at every action.', doc: `${DOCS}/approvals.md` },
      { name: 'Open in VS Code', next: true, text: 'After an administrator approves your coding key, open VS Code from Access & requests and confirm sign-in. The link contains a one-time code, so you can leave the key in Posterra. Requires Posterra Code 0.6.0.', doc: `${DOCS}/coding-tools.md` },
    ],
    roadmap: [],
  },
  {
    id: 'connect',
    name: 'Connect',
    icon: 'network',
    summary: 'One gateway for local and cloud models, and governed connections to the systems agents need.',
    capabilities: [
      { name: 'AI gateway', text: 'One LiteLLM gateway for local models (Ollama, vLLM) and 12 cloud providers, with keys, budgets, limits and fallbacks per person, team or agent.', doc: `${DOCS}/architecture.md` },
      { name: 'Connector Hub', text: 'Microsoft Entra ID, ServiceNow, Workday, Salesforce, any REST API or any MCP server, offered to agents as governed tools.', doc: `${DOCS}/connectors/README.md`, beta: true },
      { name: 'Agents from other platforms', text: 'Reads agent definitions from Copilot Studio, Agentforce, Databricks, ServiceNow, Amazon Bedrock, Vertex AI and Azure AI Foundry, so they join one inventory.', doc: `${DOCS}/agent-inventory.md` },
      { name: 'Only the gateway reaches the models', text: 'A Kubernetes network policy lets only the gateway call in-cluster models, so no app or agent can go around policies, budgets and the prompt record (on clusters that enforce network policies).', doc: `${DOCS}/architecture.md` },
      { name: 'Essentials and add-ons', next: true, text: 'New installations start with sign-in, the console, the gateway, Connector Hub and data storage. Add Studio, traces or dashboards as needed. Upgrades keep the add-ons you already use.', doc: `${DOCS}/install/add-ons.md` },
      { name: 'Guided installation', next: true, text: 'Run one command to start the installer on a virtual machine. Choose internal access only, use your own certificate or set up a public address with a managed certificate.', doc: `${DOCS}/install/guided.md` },
    ],
    roadmap: ['Billing APIs for Azure OpenAI, Amazon Bedrock and Vertex AI. Today their cost exports come in as CSV, or their gateways send OpenTelemetry.'],
  },
  {
    id: 'observe',
    name: 'Observe',
    icon: 'eye',
    summary: 'See the AI people use, inside Posterra and outside it, and how every agent and model is running.',
    capabilities: [
      { name: 'AI estate', text: 'Finds the AI apps people use, sanctioned or not, from Entra ID, card and expense data, and proxy, firewall or DNS logs you upload.', doc: `${DOCS}/ai-estate.md`, beta: true },
      { name: 'AI usage', text: 'Spend across OpenAI and Anthropic organizations, other gateways, CSV exports, and AI paid on corporate cards and expense reports, next to Posterra’s own.', doc: `${DOCS}/ai-usage.md`, beta: true },
      { name: 'AI operations', text: 'Agent runs, error rates, p95 latency and cost per run, with health targets that alert when they are breached and when they recover.', doc: `${DOCS}/ai-operations.md` },
      { name: 'Tracing and alerts', text: 'OpenTelemetry traces, Grafana and Langfuse, with alerts sent to the tools your operations team already uses.', doc: `${DOCS}/observability.md` },
      { name: 'Ask Posterra', text: 'An operations copilot that answers questions such as why spend changed, shows what it looked at, and drafts the ServiceNow incident.', doc: `${DOCS}/aiops-copilot.md` },
      { name: 'My workspace', text: 'Everyone sees their own agents and where each is in review, requests coding access, and sees their own AI use, keys, budgets and the policies that apply to them.', doc: `${DOCS}/my-workspace.md` },
    ],
    roadmap: ['Scheduled AI estate scans. Today an admin starts each scan.', 'A browser extension that sees AI use in the browser, on hold until device management and a privacy review are in place.'],
  },
  {
    id: 'govern',
    name: 'Govern',
    icon: 'shield',
    summary: 'Policies that act before a prompt reaches a model, owners for every agent and key, and evidence drawn from what ran.',
    capabilities: [
      { name: 'Policies', text: 'Rules on Open Policy Agent at the gateway and at connector actions that block, redact or log, replayed on past calls before they go live.', doc: `${DOCS}/policies.md` },
      { name: 'Agent inventory', text: 'Every agent with a risk score, an owner, quarterly attestation, a freeze when its owner leaves, and a kill switch.', doc: `${DOCS}/agent-inventory.md` },
      { name: 'Key governance', text: 'Every gateway key checked against a key policy: expiring, unused or shared keys, frozen keys, and leaked keys blocked at once.', doc: `${DOCS}/key-governance.md` },
      { name: 'Access control', text: 'Single sign-on through Keycloak with Microsoft Entra ID, roles for admins, builders and reviewers, and an audit log of every change.', doc: `${DOCS}/architecture.md` },
      { name: 'Compliance evidence', text: 'Controls for the EU AI Act, ISO/IEC 42001 and the NIST AI RMF rated from live records, with signed evidence packs. Evidence supports an audit; it is not a certification or legal advice.', doc: `${DOCS}/compliance.md` },
      { name: 'Legal discovery', text: 'A hash-chained record of every prompt through the gateway, with legal holds and export.', doc: `${DOCS}/legal-discovery.md` },
      { name: 'Recommended setup', next: true, text: 'Review settings for monitoring secrets, requiring approval before publishing and setting a coding budget per person. Apply the settings you select in one step.', doc: `${DOCS}/install/first-steps.md` },
    ],
    roadmap: ['Checking model responses as well as prompts (output guardrails).', 'Policy bundles managed in Git.', 'A kill switch for imported agents that reaches the platform they run on.'],
  },
  {
    id: 'optimize',
    name: 'Optimize',
    icon: 'gauge',
    summary: 'Every AI cost on one bill, budgets that warn early, cheaper models proven on real calls, and what each use case bought.',
    capabilities: [
      { name: 'AI ledger', text: 'One monthly bill of gateway calls, local GPU, outside use, seats, and cards and expenses, charged to cost centers, with a FOCUS export.', doc: `${DOCS}/ai-ledger.md`, beta: true },
      { name: 'Budgets and forecasts', text: 'Monthly budgets for any team, use case, key or agent, with a month-end forecast and alerts before a budget runs over.', doc: `${DOCS}/budgets.md` },
      { name: 'Savings', text: 'Shadow-test a cheaper or local model on real calls, judged against the original, then switch in one click and undo if needed.', doc: `${DOCS}/savings.md`, beta: true },
      { name: 'Value', text: 'AI cost grouped into use cases with their outcomes, so you see cost per outcome, hours saved and return per use case.', doc: `${DOCS}/value.md` },
      { name: 'Executive report', text: 'A month on one printable page: AI cost and its trend, what was governed, risks stopped, savings found and decisions waiting.', doc: `${DOCS}/value.md` },
    ],
    roadmap: ['Cost centers read from Workday or the ERP. Today they are entered by hand.', 'Currencies other than US dollars.', 'Sending part of an alias’s traffic to a candidate model (a canary) instead of switching it all.'],
  },
];

export const AUDIENCES: { who: string; what: string; pillar: string }[] = [
  { who: 'Business executives', what: 'What AI costs, what it bought and where the risk is, on one page each month.', pillar: 'optimize' },
  { who: 'CIOs and CTOs', what: 'One control plane for every model, agent and AI tool, on your own infrastructure and under an open-source license.', pillar: 'connect' },
  { who: 'AI engineering teams', what: 'One gateway with aliases, fallbacks and traces, so you can change models without changing agents.', pillar: 'connect' },
  { who: 'Developers', what: 'Posterra Code or the coding tools you already use, through a key an admin approved, with your own spend in view.', pillar: 'build' },
  { who: 'Platform engineers', what: 'One Helm chart on Kubernetes, from a laptop to managed cloud, with health, alerts and OpenTelemetry built in.', pillar: 'observe' },
  { who: 'Security and governance teams', what: 'Policies that act before a prompt reaches a model, an inventory of every agent and key, and evidence from what actually ran.', pillar: 'govern' },
  { who: 'Finance and FinOps teams', what: 'Every AI cost in one ledger, charged to cost centers, with budgets, forecasts and a FOCUS export.', pillar: 'optimize' },
];

export type Shot = { id: string; src: string; alt: string; caption: string };

const shot = (id: string, alt: string, caption: string): Shot => ({ id, src: `/images/posterra-${id}-2026-12.png`, alt, caption });

export const GALLERY: Shot[] = [
  shot('ai-ledger', 'Posterra AI ledger: every AI cost charged to a cost center', 'AI ledger. Gateway, local GPU, outside use and seats, charged to cost centers.'),
  shot('policies', 'Posterra policies: rules checked before every model call and connector action', 'Policies. Block, redact or log, and replay each policy on past calls first.'),
  shot('agents', 'Posterra agents: one inventory with risk, owners and attestation', 'Agents. Every agent with its risk, its owner and when it was last confirmed.'),
  shot('savings', 'Posterra savings: ways to cut AI cost, each with its monthly saving', 'Savings. Ways to cut AI cost, from idle seats to a cheaper model shadow-tested on real calls.'),
  shot('ai-usage', 'Posterra AI usage: spend through Posterra and outside it', 'AI usage. Spend and calls inside and outside Posterra, in one view.'),
  shot('compliance', 'Posterra compliance: EU AI Act, ISO/IEC 42001 and NIST AI RMF controls', 'Compliance. Controls rated from live records, with signed evidence packs.'),
  shot('ask-posterra', 'Ask Posterra explains why spend changed and what to do about it', 'Ask Posterra. Why did spend change? It answers and shows what it looked at.'),
  shot('my-usage', 'My usage and privacy: a person’s own AI use, keys and limits', 'My usage & privacy. What Posterra records about you, shown to you.'),
];

/** The console screen shown beside each pillar on /posterra/capabilities. Build and Connect have none yet: they get an illustration. */
export const PILLAR_SHOTS: Record<string, Shot> = {
  observe: GALLERY.find((g) => g.id === 'ai-usage')!,
  govern: GALLERY.find((g) => g.id === 'policies')!,
  optimize: GALLERY.find((g) => g.id === 'savings')!,
};

export const GALLERY_NOTE = 'These screenshots show the December 2026 console. The live demo follows development and may show features ahead of the published release. Every screen uses Posterra’s built-in sample organization, so no real company data is shown. Select a screen to open it full size.';

/** What Posterra sees, and what each part needs. Brief: show required integrations and boundaries. */
export const BOUNDARIES: { area: string; sees: string; needs: string }[] = [
  { area: 'Calls through the Posterra gateway', sees: 'Every call: model, cost, policy decision, trace and the prompt record.', needs: 'Apps and agents use a Posterra key instead of calling model providers directly.' },
  { area: 'Actions in business systems', sees: 'Every tool call an agent makes, checked against policy first.', needs: 'A Connector Hub connection for each system.' },
  { area: 'Agents built on other platforms', sees: 'Definitions, owners, models, tools and who can use each agent.', needs: 'A platform connection, or an import, for each platform.' },
  { area: 'AI apps people use', sees: 'Which apps, who uses them and the access they were granted.', needs: 'An Entra ID connection, an expense source, or proxy and DNS logs you upload.' },
  { area: 'Spend outside Posterra', sees: 'Usage and cost by model, key and day.', needs: 'Admin keys for OpenAI or Anthropic, OpenTelemetry from other gateways, or CSV exports.' },
];

export const BOUNDARY_NOTE =
  'Posterra does not see or govern AI it is not connected to. Calls that go straight to a provider, from a source you have not connected, stay outside it. Compliance evidence supports an audit; it does not make an organization compliant on its own.';

export const ARCHITECTURE = {
  users: { title: 'People and software that use AI', items: ['People in Posterra Studio and the console', 'AI agents', 'AI applications and scripts', 'Coding tools'] },
  core: {
    title: 'Posterra',
    note: 'One Helm chart on your Kubernetes',
    groups: [
      { name: 'Sign-in', items: ['Keycloak single sign-on'] },
      { name: 'Build', items: ['Posterra Studio'] },
      { name: 'AI gateway', items: ['LiteLLM: aliases, keys, budgets, fallbacks'] },
      { name: 'Connector Hub', items: ['Governed tools and MCP'] },
      { name: 'Governance', items: ['Open Policy Agent policies', 'Agent and key inventory', 'Prompt record and audit log'] },
      { name: 'Observability', items: ['OpenTelemetry, Grafana, Langfuse'] },
      { name: 'Cost optimization', items: ['Ledger, budgets, savings, value'] },
    ],
  },
  models: [
    { title: 'Local models', items: ['Ollama', 'vLLM on your GPUs'] },
    { title: 'Cloud model providers', items: ['12 providers behind the same aliases'] },
  ],
  systems: { title: 'Business systems', items: ['Entra ID, ServiceNow, Workday, Salesforce', 'Any REST API or MCP server'] },
  outside: {
    title: 'AI outside Posterra',
    items: ['SaaS AI apps', 'Other gateways', 'Agents on other platforms', 'Cards and expenses'],
    note: 'Seen only through the connections and imports you set up.',
  },
  destinations: { title: 'Your operations tools', items: ['Observability backends', 'Alerts and incidents'] },
};

export const DEPLOYMENT: { id: string; name: string; icon: IconName; text: string; needs: string }[] = [
  { id: 'laptop', name: 'A laptop or one machine', icon: 'code', text: 'For one person or a small team: Posterra in a local k3d cluster, with local open models through Ollama.', needs: 'Docker, k3d, kubectl, Helm and Ollama' },
  { id: 'dgx-spark', name: 'NVIDIA DGX Spark', icon: 'bolt', text: 'Posterra on k3s with GPU-served models, or sharing a vLLM server the Spark already runs.', needs: 'DGX OS' },
  { id: 'kubernetes', name: 'Azure Kubernetes Service or any cluster', icon: 'layers', text: 'The enterprise profile: TLS, Entra ID sign-in, managed data services and GPU node pools.', needs: 'A Kubernetes cluster and an Entra ID tenant' },
];

export const DEPLOYMENT_NOTE = 'The same Helm chart runs in every case, on amd64 and arm64. Posterra runs on your infrastructure. Models run locally or at the cloud providers you choose. Moving from 0.7.2 or earlier to 0.8 will require a one-time migration to the new Posterra resource names.';

export const INTEGRATIONS: { id: string; title: string; items: string[] }[] = [
  { id: 'models', title: 'Models', items: ['Ollama and vLLM (local)', 'Anthropic', 'OpenAI', 'Azure OpenAI', 'Amazon Bedrock', 'Google Vertex AI', 'Gemini API', 'Databricks', 'Groq', 'Mistral', 'xAI', 'OpenRouter', 'Any OpenAI-compatible endpoint'] },
  { id: 'systems', title: 'Business systems (Connector Hub)', items: ['Microsoft Entra ID (Microsoft Graph)', 'ServiceNow', 'Workday', 'Salesforce', 'Any REST API', 'Any MCP server'] },
  { id: 'agent-platforms', title: 'Agent platforms', items: ['Microsoft Copilot Studio', 'Salesforce Agentforce', 'Databricks', 'ServiceNow', 'Amazon Bedrock Agents and AgentCore', 'Google Vertex AI Agent Engine', 'Azure AI Foundry', 'Oracle AI Agent Studio (import)', 'Workday (import)'] },
  { id: 'spend', title: 'Usage and spend sources', items: ['OpenAI organization reports', 'Anthropic organization reports', 'OpenTelemetry from other gateways', 'CSV usage and billing exports', 'SAP Concur', 'Ramp', 'Brex', 'Card statement imports'] },
  { id: 'operations', title: 'Observability and alerts', items: ['Any OpenTelemetry (OTLP) backend', 'Grafana Cloud', 'Azure Monitor', 'Splunk', 'Datadog', 'Dynatrace', 'ServiceNow', 'PagerDuty', 'Microsoft Teams', 'Webhooks'] },
  { id: 'coding', title: 'Coding tools', items: ['Posterra Code (VS Code)', 'Cline', 'Continue', 'Cursor', 'Claude Code'] },
];

export const OPEN_SOURCE = {
  heading: 'Open source, self-hosted',
  points: [
    'Posterra is licensed under the Apache License 2.0, which includes an explicit patent grant. You can run, change and redistribute it.',
    'It runs on your own infrastructure. The Bayes Group does not host it or receive your data, and Posterra turns off the usage reporting of the open-source components it ships.',
    'It is built on open-source components that keep their own licenses. Grafana, Loki and Tempo (AGPL-3.0) run as separate, unmodified programs. The commercial parts of LiteLLM and Langfuse are not used.',
    'Support from The Bayes Group is a professional service, not a vendor service-level agreement.',
  ],
  builtOn: ['Langflow', 'LiteLLM', 'Open Policy Agent', 'Keycloak', 'OpenTelemetry', 'Grafana', 'Langfuse', 'PostgreSQL', 'Kubernetes'],
};

export const PATHS: { id: string; title: string; text: string; link: { label: string; to?: string; href?: string } }[] = [
  { id: 'demo', title: 'Try the live demo', text: 'Click through the console with a sample organization. Nothing to install, nothing to sign up for.', link: { label: 'Open the demo', href: POSTERRA_DEMO_URL } },
  { id: 'source', title: 'View the source', text: 'Read the code, the architecture and the decision records on GitHub.', link: { label: 'Posterra on GitHub', href: POSTERRA_REPO } },
  { id: 'docs', title: 'Read the documentation', text: 'Installation guides for a laptop, a DGX Spark and Kubernetes, and a page for every feature.', link: { label: 'Installation guide', href: INSTALL_GUIDE } },
  { id: 'guided', title: 'Request a guided demo', text: 'Walk through Posterra with us, using your questions and your environment in mind.', link: { label: 'Request a demonstration', to: '/contact' } },
  { id: 'implement', title: 'Discuss implementation', text: 'Posterra deployed, connected to your identity provider, models and systems, with your team trained.', link: { label: 'Implementation & Support', to: '/services/posterra-implementation' } },
  { id: 'support', title: 'Explore ongoing support', text: 'We run AI spend and governance for you each month, on Posterra or the tools you have.', link: { label: 'Managed AI Operations', to: '/engagements#managed-ai-operations' } },
];

/** One line under the ways to start: the free kits, for people who want something to run themselves. */
export const KITS_NOTE = {
  text: 'Want an agent to run on your own computer?',
  link: { label: 'Build a free starter kit', to: '/posterra/starter-kits' },
  after: 'Choose one of five, make it yours and download it for Langflow, the builder inside Posterra Studio. For demonstration only.',
};

export const SUBPAGES = [
  { to: '/posterra', label: 'Overview' },
  { to: '/posterra/capabilities', label: 'Capabilities' },
  { to: '/posterra/architecture', label: 'Architecture' },
  { to: '/posterra/code', label: 'Posterra Code' },
  { to: '/posterra/starter-kits', label: 'Starter kits' },
];
