export const INTRO =
  'The Bayes Group LLC is an AI consultancy based in Milwaukee, Wisconsin. We help organizations decide where AI pays off, build the systems that deliver it, and run them so they last, from a half-day workshop for a small business to a multi-system program for an enterprise.';
export const MISSION = 'To help organizations get measurable value from AI, and to prove it with evidence.';
export const WHY_BAYES = 'The name comes from Bayesian reasoning: say what you believe before the evidence arrives, test it, and update the plan as the evidence comes in. We run every engagement that way.';
// Delivery model: John confirmed 2026-12-07 that specialists are independent subcontractors (not LLC staff),
// always contracted through the LLC, in these four areas.
export const TEAM = {
  eyebrow: 'How we staff engagements',
  heading: 'A senior lead, and the right specialists',
  lead: 'Every engagement is led by a senior member of The Bayes Group. When the work needs more hands or deeper expertise, we bring in independent specialists we know and trust, so the expertise on your project fits the job, whatever the size of your organization.',
  points: [
    { title: 'One accountable lead', text: 'A senior lead from The Bayes Group runs your engagement from the first conversation to handover, and answers for the result.' },
    { title: 'Specialists when needed', text: 'Data engineering, software development, cloud, platform and security, and training and change management, added as the work requires.' },
    { title: 'One contract', text: 'Specialists work as our subcontractors, to our standards and under our direction. You have one contract and one point of contact.' },
    { title: 'Sized to the work', text: 'A small business may work with one person for two weeks. An enterprise program gets a team that grows and shrinks with each phase.' },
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
