// Industries (Phase 3). Applications are capabilities, not client claims. Founder experience lines repeat only
// wording John confirmed (claims C16 and C19); past-work references point to the three real systems on Home.
import type { IconName } from '../components/Icons';

export type Industry = {
  id: string;
  name: string;
  icon: IconName;
  intro: string;
  applications: string[];
  services: string[];
  experience?: string;
  pastWork?: string;
  note?: string;
};

export const INDUSTRIES_INTRO =
  'The methods are the same in every industry: find where AI pays off, build it so it can be trusted, and run it so it lasts. What changes is the data, the systems and the rules. These are the industries we know best.';

export const INDUSTRIES: Industry[] = [
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    icon: 'wrench',
    intro: 'Plants produce more data than anyone reads: sensor streams, maintenance logs, quality records and ERP transactions that rarely meet.',
    applications: [
      'Predictive maintenance',
      'Quality analytics',
      'Supply chain intelligence',
      'Production forecasting',
      'Engineering knowledge assistants',
      'Operational process automation',
      'Industrial data analytics',
    ],
    services: ['agentic-ai-engineering', 'fractional-ai-leadership'],
    experience: 'Our leadership brings experience leading enterprise AI and data platform work in manufacturing.',
    pastWork: 'Connected maintenance forecasting',
  },
  {
    id: 'financial-services',
    name: 'Financial services',
    icon: 'scale',
    intro: 'Documents, controls and reviews dominate the work, and every AI system has to stand up to risk and compliance scrutiny.',
    applications: [
      'Intelligent document processing',
      'Operational risk analytics',
      'Knowledge retrieval',
      'Compliance workflow support',
      'AI governance',
      'Operational automation',
      'Technology operations intelligence',
    ],
    services: ['ai-finops-governance', 'agentic-ai-engineering'],
    experience: 'Our leadership brings experience leading machine-learning work in financial technology.',
    note: 'We support compliance workflows; we do not give legal or regulatory advice.',
  },
  {
    id: 'professional-services',
    name: 'Professional services',
    icon: 'briefcase',
    intro: 'Knowledge is the product. Client documents arrive in every format, and expertise sits in people, inboxes and shared drives.',
    applications: [
      'Document processing',
      'Knowledge management',
      'Workflow automation',
      'Research assistants',
      'Client service enablement',
      'Internal productivity tools',
    ],
    services: ['agentic-ai-engineering', 'ai-finops-governance'],
    pastWork: 'Agentic document intake',
  },
  {
    id: 'retail-distribution',
    name: 'Retail and distribution',
    icon: 'layers',
    intro: 'Margins depend on having the right stock in the right place, and on answering customers quickly from catalogs, orders and policies.',
    applications: [
      'Demand forecasting',
      'Inventory optimization',
      'Customer service assistance',
      'Product knowledge retrieval',
      'Operational analytics',
    ],
    services: ['agentic-ai-engineering', 'fractional-ai-leadership'],
    pastWork: 'Customer service copilot',
  },
  {
    id: 'smb',
    name: 'Small and medium-sized businesses',
    icon: 'building',
    intro: 'There is no AI team and no room for a long program. The work has to pay off quickly and be simple to run.',
    applications: [
      'AI opportunity discovery',
      'Affordable workflow automation',
      'Customer service assistants',
      'Business intelligence',
      'Practical AI governance',
      'Workforce training',
      'Internal knowledge assistants',
    ],
    services: ['fractional-ai-leadership', 'agentic-ai-engineering'],
    note: 'Most begin with a half-day workshop or a one- to two-week assessment.',
  },
];
