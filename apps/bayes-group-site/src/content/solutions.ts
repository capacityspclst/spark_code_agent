// Solutions (Phase 3): problem-led entry points. Each points to a service line, an engagement and a resource.
import type { IconName } from '../components/Icons';

export type Solution = {
  id: string;
  problem: string;
  text: string;
  icon: IconName;
  service: string;
  engagement: string;
  resource: { label: string; to: string };
};

export const SOLUTIONS_INTRO =
  'Each problem below leads to the service that solves it, a way to begin, and something to read first.';

export const SOLUTIONS: Solution[] = [
  {
    id: 'ai-spend',
    problem: "We spend on AI and can't see where it goes",
    text: 'Seats, add-ons, API keys and GPUs on different bills, with no owner and no total.',
    icon: 'chart',
    service: 'ai-finops-governance',
    engagement: 'ai-spend-governance-assessment',
    resource: { label: 'Where does your AI money go? Tracking AI spend by team and use case', to: '/insights/where-does-your-ai-money-go' },
  },
  {
    id: 'ai-leadership',
    problem: "We need AI leadership, but not a full-time hire yet",
    text: 'AI decisions are piling up and nobody senior owns them.',
    icon: 'compass',
    service: 'fractional-ai-leadership',
    engagement: 'fractional-chief-ai-officer',
    resource: { label: 'How to measure the ROI of an AI project before you build it', to: '/insights/measure-ai-roi-before-you-build' },
  },
  {
    id: 'where-to-start',
    problem: "We don't know where AI fits in our business",
    text: 'Plenty of ideas, vendor pitches and pilots, and no basis for choosing.',
    icon: 'target',
    service: 'fractional-ai-leadership',
    engagement: 'ai-opportunity-assessment',
    resource: { label: 'How to measure the ROI of an AI project before you build it', to: '/insights/measure-ai-roi-before-you-build' },
  },
  {
    id: 'automate-process',
    problem: 'We want to automate a manual process',
    text: 'Documents keyed in by hand, questions answered by searching several systems, steps copied between tools.',
    icon: 'agent',
    service: 'agentic-ai-engineering',
    engagement: 'agentic-ai-accelerator',
    resource: { label: 'How we build', to: '/systems' },
  },
  {
    id: 'prototype-to-production',
    problem: "Our AI prototype won't survive real users",
    text: 'It works for its builder. There is no evaluation, no tracing, no budget and no runbook.',
    icon: 'rocket',
    service: 'agentic-ai-engineering',
    engagement: 'managed-ai-engineering',
    resource: { label: 'How we build', to: '/systems' },
  },
  {
    id: 'ai-policy',
    problem: 'We need an AI policy people will actually follow',
    text: 'Customers and auditors are asking how you govern AI, and there is no written answer yet.',
    icon: 'shield',
    service: 'ai-finops-governance',
    engagement: 'ai-spend-governance-assessment',
    resource: { label: 'An AI use policy a small business can actually follow', to: '/insights/ai-use-policy-small-business' },
  },
  {
    id: 'ai-tool-rules',
    problem: 'Our teams use AI assistants and coding agents with no shared rules',
    text: 'Claude, Copilot and other agents can read files and run commands, and everyone sets them up differently.',
    icon: 'code',
    service: 'ai-finops-governance',
    engagement: 'ai-spend-governance-assessment',
    resource: { label: 'How to write an AI skill your team can reuse in Claude, Codex and Copilot', to: '/insights/how-to-write-an-ai-skill' },
  },
  {
    id: 'private-ai',
    problem: 'We need AI that keeps our data on our own infrastructure',
    text: 'Sensitive data, cost or policy rules out sending everything to a public model API.',
    icon: 'lock',
    service: 'agentic-ai-engineering',
    engagement: 'private-ai-deployment',
    resource: { label: 'Posterra: the open-source AI control plane', to: '/posterra' },
  },
  {
    id: 'team-skills',
    problem: 'Our people need AI skills they can use on Monday',
    text: 'Executives need judgment, managers need a plan, engineers need hands-on practice.',
    icon: 'graduation',
    service: 'training',
    engagement: 'executive-ai-workshop',
    resource: { label: 'Training courses', to: '/training' },
  },
];
