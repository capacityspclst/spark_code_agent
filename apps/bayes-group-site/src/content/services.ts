export type ServiceItem = {
  name: string;
  description: string;
  link?: { label: string; to: string };
};

export type ServiceSection = {
  id: string;
  title: string;
  intro?: string;
  photo?: string;
  items: ServiceItem[];
  typicalEngagement: string;
};

export const SERVICE_SECTIONS: ServiceSection[] = [
  {
    id: 'enablement',
    title: 'AI Enablement',
    intro: 'We start with your data, processes and goals to find where AI will pay off. You leave with a clear, prioritized roadmap and the governance to follow it.',
    photo: 'strategy-session',
    items: [
      {
        name: 'AI readiness assessment',
        description: 'We evaluate your data, processes and infrastructure to determine AI readiness.',
      },
      {
        name: 'Use-case discovery and prioritization',
        description: 'We work with stakeholders to uncover high-value AI use cases and rank them.',
      },
      {
        name: 'AI strategy and roadmap',
        description: 'We craft a strategic plan with milestones, resources, and governance.',
      },
      {
        name: 'AI governance and responsible-AI policy',
        description: 'We help you establish policies for ethical, compliant AI deployment.',
      },
    ],
    typicalEngagement: '2 to 6 weeks',
  },
  {
    id: 'training',
    title: 'Training',
    intro: 'Hands-on sessions teach your people the fundamentals and the advanced techniques. Each format is built for the audience in the room, from executives to engineers.',
    photo: 'team-workshop',
    items: [
      { name: 'Executive AI briefings', description: 'Short sessions for leaders to understand AI impact and strategy.' },
      { name: 'Hands-on team workshops', description: 'Practical workshops to build AI skills within your teams.' },
      { name: 'Deep-learning bootcamps for technical teams', description: 'Intensive training on deep learning techniques and tooling.' },
      { name: 'Custom curricula', description: 'Tailored courses designed around your specific challenges.' },
    ],
    typicalEngagement: '2 to 6 weeks',
  },
  {
    id: 'custom-development',
    title: 'Custom Development',
    intro: 'We design and build production-grade AI systems that fit the stack you already run. Your team gets the knowledge transfer to own them afterwards.',
    photo: 'custom-development',
    items: [
      { name: 'LLM and retrieval-augmented (RAG) applications', description: 'We build large language model solutions with context retrieval.' },
      { name: 'AI agents and workflow automation', description: 'Design and implement AI-driven agents to automate processes.' },
      { name: 'Predictive models and ML pipelines', description: 'End-to-end pipelines for forecasting and classification tasks.' },
      { name: 'Deep-learning solutions', description: 'Custom neural network models for vision, NLP, and more.' },
      { name: 'Integration with existing systems', description: 'Seamless integration of AI components into your tech stack.' },
      { name: 'Agentic systems and multi-system integration', description: 'We build agentic AI that connects across your enterprise systems.', link: { label: 'See how we build', to: '/systems' } },
    ],
    typicalEngagement: '2 to 6 weeks',
  },
  {
    id: 'ai-operations',
    title: 'AI Operations',
    intro: "See, control and cut what your organization spends on AI. We find every AI tool, agent and API key in use, put an owner and a budget on each, and keep sensitive data out of prompts. We run it on Posterra, our open-source control plane, or on the tools you already have.",
    items: [
      { name: 'AI inventory and ownership', description: 'We find every AI tool, agent and API key in use, sanctioned or not, and give each one an owner.' },
      { name: 'AI spend tracking and chargeback', description: 'One monthly report of every AI cost, from seats and add-ons to API calls and GPUs, charged to the teams that use them.' },
      { name: 'Data-protection policies', description: 'Rules that block or redact customer data before a model ever sees the prompt.' },
      { name: 'Cost reduction', description: 'We shadow-test cheaper or local models on real calls and switch only when the answers hold up.' },
      { name: 'Compliance evidence', description: 'Evidence for the EU AI Act, ISO/IEC 42001 and the NIST AI RMF, drawn from what actually ran.' },
      { name: 'Setup or ongoing management', description: 'A one-time setup that hands the dashboards and runbooks to your team, or a monthly managed service with a spend review each month.', link: { label: 'See Posterra', to: '/products' } },
    ],
    typicalEngagement: '2 to 4 weeks to set up, then optional monthly management',
  }
];
