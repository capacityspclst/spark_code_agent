export const INTRO =
  'The Bayes Group LLC is an AI consultancy based in Milwaukee, Wisconsin. We help organizations decide where AI pays off, build the systems that deliver it, and run them so they last, from a half-day workshop for a small business to a multi-system program for an enterprise.';
export const MISSION = 'To help organizations get measurable value from AI, and to prove it with evidence.';
export const WHY_BAYES = 'The name comes from Bayesian reasoning: say what you believe before the evidence arrives, test it, and update the plan as the evidence comes in. We run every engagement that way.';
// Expertise model (claim C21): specialists are brought in as needed (John, 2026-12-07). Framed around what the
// client gets; how the team is assembled (subcontracting, contracts) is not site copy.
export const TEAM = {
  eyebrow: 'How we work with you',
  heading: 'The expertise your project needs',
  lead: 'Every engagement is led by The Bayes Group, from the first conversation to handover. When a project calls for more capacity or specialist skills, we bring them in, so you get the expertise the work needs, whatever the size of your organization.',
  points: [
    { title: 'One point of accountability', text: 'One lead answers for your engagement, from the first conversation to handover.' },
    { title: 'The right skills', text: 'Data engineering, software development, cloud, platform and security, and training and change management, as the work requires.' },
    { title: 'Scaled to the work', text: 'A two-week assessment for a small business or a multi-phase program for an enterprise, with the capacity each one needs.' },
  ],
};
export const FOUNDERS = [
  {
    name: 'John Platais',
    role: 'Founder & Principal',
    credentials: [
      'MS in Data Science, University of Wisconsin-Oshkosh',
      'Certified Agentic AI System Architect (ADaSci)',
      'Listed inventor on 35 US patents',
      'Microsoft Certified Solutions Expert: Data Management and Analytics',
      'Lean Six Sigma Green Belt',
    ],
    bio: [
      'John is an enterprise AI and data platform leader. He spent twelve years in financial technology leading machine-learning work and building a data science team, and today leads enterprise AI and data platforms in manufacturing.',
      "His master's research applied gradient boosting and graph neural networks to enterprise configuration management databases. He founded The Bayes Group to bring the same rigor to organizations of every size, and he sets the standard every engagement is held to.",
    ],
    image: {
      src: '/images/founder-john-platais.jpg',
      srcSmall: '/images/founder-john-platais-320.jpg',
      alt: 'John Platais',
    },
    project: {
      text: 'Creator of Posterra, the open-source control plane for all AI use.',
      link: { label: 'Posterra on GitHub', href: 'https://github.com/capacityspclst/posterra' },
    },
  },
];
export const VALUES = [
  { title: 'Evidence over hype', description: 'We recommend what data and proven methods support, and we say so when AI is not the answer.' },
  { title: 'Build to transfer', description: 'Your team can run, maintain and extend what we build, without depending on us.' },
  { title: 'Vendor-neutral', description: 'We recommend the best tool for the job, whoever makes it, even when that is not our own.' },
  { title: 'Responsible by design', description: 'Privacy, security and human oversight are designed in from the start, not added at the end.' },
];
