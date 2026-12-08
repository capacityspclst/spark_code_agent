// The free tools (/tools), listed on /tools and on the home page.
export const FREE_TOOLS = [
  {
    id: 'skill-builder',
    title: 'Skill builder',
    tag: 'Claude · Codex · Copilot · Cursor · Gemini CLI',
    text: 'Build a skill that teaches your AI tool one job, such as a release checklist, a report format or a code review. Checks for clarity, size and security run as you type.',
    link: { label: 'Build a skill', to: '/tools/skill-builder' },
  },
  {
    id: 'starter-kits',
    title: 'Agent starter kits',
    tag: 'Langflow · Posterra Studio',
    text: 'Choose one of five AI agents, from a customer FAQ assistant to an invoice extractor, make it yours and download it to run in Langflow.',
    link: { label: 'Build a starter kit', to: '/posterra/starter-kits' },
  },
];

export const HOME_TOOLS = {
  eyebrow: 'Free tools',
  heading: 'Try it yourself, free',
  intro: 'Build something useful in your browser and download it. What you type stays on your device.',
  link: { label: 'All free tools', to: '/tools' },
};
